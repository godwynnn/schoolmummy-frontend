import MediaForm from "../../../../components/MediaForm";

export default function Facilities({ branding }) {
  return (
    <div className="space-y-4">
      <MediaForm
        field={"facilities"}
        model={"branding"}
        object={branding}
        // setter={getBranding}
      />
    </div>
  );
}
