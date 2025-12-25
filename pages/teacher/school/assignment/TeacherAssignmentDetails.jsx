import {
  DeleteOutline,
  EditOutlined,
  MoreVertOutlined
} from "@mui/icons-material";
import {
  Button,
  Dropdown,
  DropdownItem,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Tabs
} from "flowbite-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import CircularLoading from "../../../../components/CircularLoading";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";

import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import { useModalContext } from "../../../../contexts/ModalContext";
import { ENDPOINT } from "../../../../utils/env";
import AssignmentAttachmentCard from "../../components/AssignmentAttachmentCard";
import AssignmentDescriptionCard from "../../components/AssignmentDescriptionCard";
import AssignmentDetailsCard from "../../components/AssignmentDetailsCard";
import StudentSubmissionCard from "../../components/StudentSubmissionCard";
import EditAssignment from "./components/EditAssignment";

export default function TeacherAssignmentDetails() {
  const params = useParams();
  const assignmentId = params.asid;
  const classroomId = params.clid;
  const { schoolProfile, classProfile} = useOutletContext();

  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  document.title = `${ assignment ? assignment.subject.name  : ''} Assignment - SchoolMummy`
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const res = await submitRequest({
          url: `/classroom/assignment`,
          method: "GET",
          params: {
            assignment_id: assignmentId,
            classroom_id:classroomId,
          },
        });
        if (res.status === "success") {
          setAssignment(res.assignment);
          document.title = `${res.assignment.title} - Assignment Details - SchoolMummy`;
        } else {
          toastMessage("error", res.error || "Failed to load assignment");
        }
      } catch (err) {
        toastMessage("error", err.message || "An error occured. Try again later");
      } finally {
        setLoading(false);
      }
    };

    fetchAssignment();
  }, [assignmentId]);

  // Delete handler
  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await submitRequest({
        url: `/classroom/assignment`,
        method: "DELETE",
        data: {
          assignment_id: assignmentId,
        },
      });

      if (res.status === "success") {
        toastMessage("success", "Assignment deleted successfully");
        navigate(
          `/classroom/assignments/${assignment.school.id}/${assignment.campus.id}/${assignment.school_class.id}`,
          { replace: true }
        );
      } else {
        toastMessage("error", res.error || "Failed to delete assignment");
      }
    } catch (err) {
      toastMessage("error", err.message || "An error occured. Try again later");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  // Handle ESC key for lightbox close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    if (lightboxOpen) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [lightboxOpen]);

  if (loading) return <CircularLoading />;

  if (!assignment)
    return (
      <p className="text-center text-gray-500 mt-10">
        Could not load assignment details.
      </p>
    );

  return (
    <section className="p-3 md:p-6">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Header with dropdown */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-bold">{assignment.title}</h1>
            <p className="text-lg">{assignment.subject.name}</p>
            <p className="text-sm text-gray-600">
              <span className="">{assignment.school?.name} - </span>
              {assignment.campus?.name}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Dropdown
              label={
                <Button
                  outline
                  className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0"
                >
                  <MoreVertOutlined fontSize="small" />
                </Button>
              }
              arrowIcon={false}
              inline
            >
              <DropdownItem
                className="flex items-center gap-2"
                 onClick={() =>
                             setModalStatus(() => ({
                               isOpen: true,
                               content: <EditAssignment assignment={assignment} classProfile={classProfile} setAssignment={setAssignment} />,
                               title: "Create Assignment",
                             }))
                           }
              >
                <EditOutlined sx={{ fontSize: 20 }} />
                <span>Edit</span>
              </DropdownItem>
              <DropdownItem
                className="flex items-center gap-2"
                onClick={() => setShowDeleteModal(true)}
              >
                <DeleteOutline sx={{ fontSize: 20, color: "red" }} />
                <span>Delete</span>
              </DropdownItem>
            </Dropdown>
          </div>
        </div>

        {/* Tabs */}
        <Tabs>
          {/* Details Tab */}
          <Tabs.Item title="Details">
            <div className="space-y-4">
              <AssignmentDetailsCard assignment={assignment} />

              {assignment.description && (
                <AssignmentDescriptionCard
                  description={assignment.description}
                />
              )}

              {assignment.attachment && (
                <AssignmentAttachmentCard
                  attachment={assignment.attachment}
                  onOpenLightbox={() => setLightboxOpen(true)}
                />
              )}
            </div>
          </Tabs.Item>

          {/* Submissions Tab with count */}
          {/* Submissions Tab with count */}
          <Tabs.Item
            title={`Submissions (${assignment.submissions?.length || 0})`}
          >
            {assignment.submissions && assignment.submissions.length > 0 ? (
              <div className="flex flex-col gap-4 items-start">
                {Object.values(
                  assignment.submissions.reduce((acc, sub) => {
                    const key = sub.user.id;
                    if (!acc[key]) {
                      acc[key] = {
                        student_id: sub.student_id,
                        student_name: sub.student_name,
                        student_avatar: sub.student_avatar,
                        submissions: [],
                      };
                    }
                    acc[key].submissions.push(sub);
                    return acc;
                  }, {})
                ).map((user, i) => (
                  <StudentSubmissionCard schoolProfile={schoolProfile} key={i} user={user} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No submissions yet.</p>
            )}
          </Tabs.Item>
        </Tabs>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <ModalHeader>Delete Assignment</ModalHeader>
        <ModalBody>
          <p className="text-sm text-gray-600">
            Are you sure you want to delete <b>{assignment.title}</b>? This
            action cannot be undone.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button
            pill
            color="failure"
            onClick={handleDelete}
            disabled={deleting}
            className={deleting ? "opacity-50 cursor-not-allowed" : ""}
          >
            {deleting ? "Deleting..." : "Yes, Delete"}
          </Button>
          <Button
            pill
            color="gray"
            onClick={() => setShowDeleteModal(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      {/* Lightbox for attachment */}

      {lightboxOpen && (
        <AttachmentLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          src={ENDPOINT + assignment.attachment}
        />
      )}
    </section>
  );
}
