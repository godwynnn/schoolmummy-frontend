import Button from "../../../components/Button";

export default function PaginationControls({ pagination, onPageChange }) {
  return (
    <div className="flex justify-between items-center mt-4">
      <Button
        disabled={!pagination.has_previous}
        onClick={() => onPageChange(pagination.page - 1)}
      >
        Previous
      </Button>
      <span>
        Page {pagination.page} of {pagination.total_pages}
      </span>
      <Button
        disabled={!pagination.has_next}
        onClick={() => onPageChange(pagination.page + 1)}
      >
        Next
      </Button>
    </div>
  );
}
