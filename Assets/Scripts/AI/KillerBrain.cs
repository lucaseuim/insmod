using System;
using UnityEngine;
using UnityEngine.AI;

/// <summary>
/// First-slice antagonist AI. Perception is sampled at 6 Hz; navigation is repathed
/// separately so the agent does not raycast or rebuild paths every frame.
/// Place on an enemy with NavMeshAgent and assign a target and patrol points.
/// </summary>
[RequireComponent(typeof(NavMeshAgent))]
public sealed class KillerBrain : MonoBehaviour
{
    public enum Mode { Patrol, Investigate, Chase, Search, Return }

    [Header("References")]
    [SerializeField] private Transform target;
    [SerializeField] private Transform[] patrolPoints;
    [SerializeField] private LayerMask sightBlockers = ~0;

    [Header("Perception")]
    [SerializeField, Min(1f)] private float sightRange = 13f;
    [SerializeField, Range(20f, 180f)] private float fieldOfView = 105f;
    [SerializeField, Min(0.5f)] private float loseSightRange = 17f;
    [SerializeField, Min(0.1f)] private float sensorInterval = 0.16f;
    [SerializeField, Min(1f)] private float hearingMultiplier = 1f;

    [Header("Movement")]
    [SerializeField, Min(0.1f)] private float patrolSpeed = 2.2f;
    [SerializeField, Min(0.1f)] private float investigateSpeed = 3f;
    [SerializeField, Min(0.1f)] private float chaseSpeed = 4.8f;
    [SerializeField, Min(0.1f)] private float repathInterval = 0.25f;
    [SerializeField, Min(0.1f)] private float waypointTolerance = 1.1f;

    [Header("Search")]
    [SerializeField, Min(0f)] private float searchDuration = 5f;
    [SerializeField, Min(0f)] private float investigateDuration = 7f;

    private NavMeshAgent agent;
    private Mode mode;
    private int patrolIndex;
    private float nextSensorTime;
    private float nextPathTime;
    private float stateEndsAt;
    private Vector3 homePosition;
    private Vector3 lastKnownPosition;
    private bool hasLastKnownPosition;

    public Mode CurrentMode => mode;
    public Vector3 LastKnownPosition => lastKnownPosition;

    private void Awake()
    {
        agent = GetComponent<NavMeshAgent>();
        homePosition = transform.position;
    }

    private void OnEnable() => NoiseEmitter.NoiseMade += OnNoiseMade;
    private void OnDisable() => NoiseEmitter.NoiseMade -= OnNoiseMade;

    private void Start()
    {
        ChangeMode(Mode.Patrol);
        SetNextPatrolDestination();
    }

    private void Update()
    {
        if (Time.time >= nextSensorTime)
        {
            nextSensorTime = Time.time + sensorInterval;
            SamplePerception();
        }

        switch (mode)
        {
            case Mode.Patrol:
                agent.speed = patrolSpeed;
                if (HasArrived()) SetNextPatrolDestination();
                break;
            case Mode.Investigate:
                agent.speed = investigateSpeed;
                if (Time.time >= stateEndsAt) ChangeMode(Mode.Search);
                break;
            case Mode.Chase:
                agent.speed = chaseSpeed;
                if (target != null && CanSeeTarget())
                    RememberTarget();
                else if (Vector3.Distance(transform.position, lastKnownPosition) > loseSightRange)
                    ChangeMode(Mode.Search);
                else if (HasArrived())
                    ChangeMode(Mode.Search);
                break;
            case Mode.Search:
                agent.speed = investigateSpeed;
                if (Time.time >= stateEndsAt) ChangeMode(Mode.Return);
                break;
            case Mode.Return:
                agent.speed = patrolSpeed;
                if (HasArrived()) ChangeMode(Mode.Patrol);
                break;
        }
    }

    private void SamplePerception()
    {
        if (target == null || !target.gameObject.activeInHierarchy) return;
        if (CanSeeTarget())
        {
            RememberTarget();
            ChangeMode(Mode.Chase);
        }
    }

    private bool CanSeeTarget()
    {
        Vector3 eye = transform.position + Vector3.up * 1.65f;
        Vector3 aim = target.position + Vector3.up * 1.2f;
        Vector3 offset = aim - eye;
        float distance = offset.magnitude;
        float limit = mode == Mode.Chase ? loseSightRange : sightRange;
        if (distance > limit) return false;
        if (Vector3.Angle(transform.forward, offset) > fieldOfView * 0.5f) return false;

        if (Physics.Raycast(eye, offset.normalized, out RaycastHit hit, distance, sightBlockers,
                QueryTriggerInteraction.Ignore))
            return hit.transform == target || hit.transform.IsChildOf(target);

        return true;
    }

    private void RememberTarget()
    {
        lastKnownPosition = target.position;
        hasLastKnownPosition = true;
        RequestDestination(lastKnownPosition);
    }

    private void OnNoiseMade(Vector3 position, float loudness, Transform source)
    {
        if (source == transform || mode == Mode.Chase) return;
        float hearingDistance = loudness * hearingMultiplier;
        if ((position - transform.position).sqrMagnitude > hearingDistance * hearingDistance) return;

        lastKnownPosition = position;
        hasLastKnownPosition = true;
        ChangeMode(Mode.Investigate);
    }

    private void ChangeMode(Mode next)
    {
        if (mode == next) return;
        mode = next;
        switch (mode)
        {
            case Mode.Patrol:
                SetNextPatrolDestination();
                break;
            case Mode.Investigate:
                stateEndsAt = Time.time + investigateDuration;
                RequestDestination(lastKnownPosition);
                break;
            case Mode.Chase:
                RequestDestination(lastKnownPosition);
                break;
            case Mode.Search:
                stateEndsAt = Time.time + searchDuration;
                if (hasLastKnownPosition) RequestDestination(lastKnownPosition);
                break;
            case Mode.Return:
                RequestDestination(homePosition);
                break;
        }
    }

    private void SetNextPatrolDestination()
    {
        if (patrolPoints == null || patrolPoints.Length == 0) return;
        Transform point = patrolPoints[patrolIndex % patrolPoints.Length];
        patrolIndex = (patrolIndex + 1) % patrolPoints.Length;
        if (point != null) RequestDestination(point.position);
    }

    private void RequestDestination(Vector3 destination)
    {
        if (Time.time < nextPathTime || !agent.isOnNavMesh) return;
        nextPathTime = Time.time + repathInterval;
        agent.SetDestination(destination);
    }

    private bool HasArrived()
    {
        return agent.isOnNavMesh && !agent.pathPending &&
               agent.hasPath && agent.remainingDistance <= Mathf.Max(agent.stoppingDistance, waypointTolerance);
    }
}

/// <summary>Call Report from footsteps, thrown objects or other audible gameplay events.</summary>
public static class NoiseEmitter
{
    public static event Action<Vector3, float, Transform> NoiseMade;

    public static void Report(Vector3 position, float radius, Transform source = null)
    {
        if (radius > 0f) NoiseMade?.Invoke(position, radius, source);
    }
}
