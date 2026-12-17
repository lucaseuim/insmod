using UnityEngine;

/// <summary>
/// Temporary atmospheric controller for the first Belo Horizonte night scene.
/// Attach to a scene object. Requires URP volume setup for full post-processing.
/// </summary>
[ExecuteAlways]
public sealed class NightAtmosphere : MonoBehaviour
{
    [SerializeField] private Light moonLight;
    [SerializeField, Range(0f, 1f)] private float fogDensity = 0.012f;
    [SerializeField] private Color fogColor = new Color(0.055f, 0.075f, 0.10f);

    private void OnEnable() => Apply();
    private void OnValidate() => Apply();

    private void Apply()
    {
        RenderSettings.fog = true;
        RenderSettings.fogMode = FogMode.ExponentialSquared;
        RenderSettings.fogDensity = fogDensity;
        RenderSettings.fogColor = fogColor;

        if (moonLight != null)
        {
            moonLight.color = new Color(0.55f, 0.66f, 0.82f);
            moonLight.intensity = 0.35f;
        }
    }
}
