import { Trash } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useConfirmContext } from "../../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";

function EditScore({ score, setScores, schoolProfile }) {
  const { setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const [btnDisabled, setBtnDisabled] = useState(false);
    const { setConfirmStatus } = useConfirmContext();
  
  const submitDeleteScoreForm = () => {
    submitRequest({
      url: "/teacher/school/scores",
      method: "DELETE",
      data: { id: score.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("success", "Score deleted successfully");
          setScores((_) => response.scores);
          setModalStatus(() => ({
            isOpen: false,
          }));
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error || "An error occured. Try again later");
      },
    });
  };
  const testTypes = schoolProfile?.school?.test_types || [];

  /**
   * Initialize scores using school test types
   * Prefill from student's existing scores
   */
  const [editScoreForm, setEditScoreForm] = useState(() => {
    const initialScores = {};

    testTypes.forEach(({ code }) => {
      initialScores[code] = Number(score?.scores?.[code] || 0);
    });

    return {
      id: score?.id,
      scores: initialScores,
    };
  });

  /**
   * Total score (always derived)
   */
  const total = useMemo(() => {
    return Object.values(editScoreForm.scores).reduce(
      (sum, value) => sum + Number(value || 0),
      0
    );
  }, [editScoreForm.scores]);

  /**
   * Disable save when invalid
   */
  useEffect(() => {
    setBtnDisabled(!editScoreForm.id || total === 0);
  }, [editScoreForm.id, total]);

  const submitEditScoreForm = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/teacher/school/scores",
      method: "PUT",
      data: editScoreForm,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success") {
          toast.success("Score edited successfully");
          setScores(res.scores);
          setModalStatus({ isOpen: false });
        } else {
          toast.error(res.error);
        }
      },
      onError: (err) => {
        toast.error(err?.error || "Something went wrong");
      },
    });
  };

  return (
    <form
      className="relative bg-white rounded-lg"
      onSubmit={submitEditScoreForm}
    >
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
        {testTypes.map(({ name, code }) => (
          <div key={code}>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              {name}
            </label>

            <Input
              type="number"
              value={editScoreForm.scores[code]}
              onChange={(value) =>
                setEditScoreForm((current) => ({
                  ...current,
                  scores: {
                    ...current.scores,
                    [code]: Number(value),
                  },
                }))
              }
            />
          </div>
        ))}
      </div>

      <div className="flex items-center mt-5">
        <p className="text-2xl">
          <strong>Total: {total}</strong>
        </p>
      </div>

      <div className="flex items-center justify-between pt-6 border-t mt-5 border-gray-200">
         <Button
         type="button"
         color="red"
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept: submitDeleteScoreForm,
                isOpen: true,
                title: "Are you sure you want to delete this score?",
                message: <p>This score will be deleted</p>,
                status: "danger",
              }))
            }
            text={'Delete'}
            Icon={Trash}
            />
            
      <Button text="Save Score" disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default EditScore;
