import React from "react";
import { Card } from "flowbite-react";
import { ENDPOINT } from "../../../utils/env";

export default function AssignmentAttachmentCard({ attachment, onOpenLightbox }) {
  return (
    <Card>
      <h2 className="text-lg font-semibold mb-2">Attachment</h2>
      {/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(attachment) ? (
        <div className="flex justify-center">
          <img
            src={ENDPOINT + attachment}
            alt="Assignment Attachment"
            className="max-h-64 w-auto rounded-lg object-contain cursor-pointer"
            onClick={onOpenLightbox}
          />
        </div>
      ) : (
        <a
          href={ENDPOINT + attachment}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 hover:underline text-sm font-medium break-words flex items-center gap-2"
        >
          📄 Download Attachment
        </a>
      )}
    </Card>
  );
}
