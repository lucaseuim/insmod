using UnityEngine;

/// <summary>
/// Early third-person movement controller. Placeholder input uses the legacy Input Manager;
/// configure a mobile virtual joystick before shipping.
/// </summary>
[RequireComponent(typeof(CharacterController))]
public sealed class SurvivorController : MonoBehaviour
{
    [SerializeField] private Transform cameraTransform;
    [SerializeField] private float walkSpeed = 3.0f;
    [SerializeField] private float sprintSpeed = 5.2f;
    [SerializeField] private float gravity = -18f;
    [SerializeField] private float maxStamina = 5f;
    [SerializeField] private float staminaRecovery = 1.25f;

    private CharacterController motor;
    private float verticalVelocity;
    private float stamina;

    public float Stamina01 => maxStamina <= 0f ? 0f : stamina / maxStamina;

    private void Awake()
    {
        motor = GetComponent<CharacterController>();
        stamina = maxStamina;
    }

    private void Update()
    {
        Vector2 input = new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical"));
        input = Vector2.ClampMagnitude(input, 1f);

        Vector3 forward = cameraTransform ? cameraTransform.forward : transform.forward;
        Vector3 right = cameraTransform ? cameraTransform.right : transform.right;
        forward.y = 0f;
        right.y = 0f;
        forward.Normalize();
        right.Normalize();

        bool sprintRequested = Input.GetKey(KeyCode.LeftShift) && input.y > 0.1f && stamina > 0f;
        float speed = sprintRequested ? sprintSpeed : walkSpeed;
        if (sprintRequested) stamina = Mathf.Max(0f, stamina - Time.deltaTime);
        else stamina = Mathf.Min(maxStamina, stamina + staminaRecovery * Time.deltaTime);

        Vector3 horizontal = (forward * input.y + right * input.x) * speed;
        if (motor.isGrounded && verticalVelocity < 0f) verticalVelocity = -2f;
        verticalVelocity += gravity * Time.deltaTime;
        horizontal.y = verticalVelocity;

        motor.Move(horizontal * Time.deltaTime);
        if (input.sqrMagnitude > 0.01f)
        {
            Quaternion target = Quaternion.LookRotation(forward * input.y + right * input.x);
            transform.rotation = Quaternion.Slerp(transform.rotation, target, 12f * Time.deltaTime);
        }
    }
}
