import MediaForm from "../../../../components/MediaForm";

export default function Gallery({ branding }) {
  return (
    <div className="space-y-4">
      <MediaForm
        field={"gallery"}
        model={"branding"}
        object={branding}
        // setter={getBranding}
      />
    </div>
  );
}
