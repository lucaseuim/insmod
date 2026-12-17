using UnityEngine;

/// <summary>
/// Generates a greybox-only landmark layout to validate scale and sightlines.
/// This is not final art and does not claim geospatial accuracy.
/// </summary>
public sealed class PracaSeteGreybox : MonoBehaviour
{
    [SerializeField] private Material roadMaterial;
    [SerializeField] private Material buildingMaterial;
    [SerializeField] private Material landmarkMaterial;
    [SerializeField] private float blockScale = 1f;

    [ContextMenu("Build Greybox")]
    public void Build()
    {
        foreach (Transform child in transform)
        {
#if UNITY_EDITOR
            if (!Application.isPlaying) DestroyImmediate(child.gameObject);
            else Destroy(child.gameObject);
#else
            Destroy(child.gameObject);
#endif
        }

        Make("Ground", new Vector3(0, -0.2f, 0), new Vector3(90, 0.4f, 90), roadMaterial);
        Make("Amazonas road", new Vector3(-13, 0, 0), new Vector3(8, 0.1f, 90), roadMaterial);
        Make("Afonso Pena road", new Vector3(0, 0, 13), new Vector3(90, 0.1f, 8), roadMaterial);
        Make("Obelisk base", new Vector3(0, 0.5f, 0), new Vector3(2.2f, 1f, 2.2f), landmarkMaterial);
        Make("Obelisk shaft", new Vector3(0, 5f, 0), new Vector3(0.45f, 9f, 0.45f), landmarkMaterial);

        PlaceBuilding("Block NE", 20, 20, 14, 18);
        PlaceBuilding("Block NW", -20, 20, 14, 18);
        PlaceBuilding("Block SE", 20, -20, 14, 18);
        PlaceBuilding("Block SW", -20, -20, 14, 18);
    }

    private void PlaceBuilding(string label, float x, float z, float width, float height)
    {
        Make(label, new Vector3(x, height * 0.5f, z),
            new Vector3(width, height, 18) * blockScale, buildingMaterial);
    }

    private void Make(string label, Vector3 position, Vector3 scale, Material material)
    {
        GameObject part = GameObject.CreatePrimitive(PrimitiveType.Cube);
        part.name = label;
        part.transform.SetParent(transform, false);
        part.transform.localPosition = position;
        part.transform.localScale = scale;
        if (material) part.GetComponent<Renderer>().sharedMaterial = material;
    }
}
