
export default function StudentStudy({classroom}) {
  return (
  <section>
      <div className="p-2 border-b border-gray-200">
        <div className="font-medium text-xs text-gray-600">
          {classroom?.name}
        </div>
      </div>
    </section>
  )
}
