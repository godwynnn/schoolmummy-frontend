import { Globe, Mail, MapPin, Phone } from "lucide-react";

export default function ContactCard({ school }) {
  if (!school) return null;

  const { email, phone, location, city, state, country, website } = school;

  const hasContent =
    email || phone || location || city || state || country || website;

  if (!hasContent) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">
        Contact Information
      </h3>

      <div className="space-y-3 text-sm text-gray-600">
        {school.branding.email_1 && (
          <div className="flex items-start gap-3">
            <Mail size={16} className="mt-0.5 text-gray-400" />
            <span>{school.branding.email_1}</span>
          </div>
        )}

        {school.branding.phone_number_1 && (
          <div className="flex items-start gap-3">
            <Phone size={16} className="mt-0.5 text-gray-400" />
            <p>

            {school.branding.phone_number_1 && (
              <span>{school.branding.phone_number_1}</span>
            )}

            {school.branding.phone_number_2 && (
              <span>, {school.branding.phone_number_2}</span>
            )}
            {school.branding.phone_number_3 && (
              <span>, {school.branding.phone_number_3}</span>
            )}
            </p>
          </div>
        )}

        <div className="flex items-start gap-3">
          <MapPin size={16} className="mt-0.5 text-gray-400" />
          <span>
            {[location, city, state, country].filter(Boolean).join(", ")}
          </span>
        </div>

        {website && (
          <div className="flex items-start gap-3">
            <Globe size={16} className="mt-0.5 text-gray-400" />
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {website}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
