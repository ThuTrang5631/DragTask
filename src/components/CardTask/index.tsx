interface CardTaskProps {
  titleCard: string;
  taskOrder: string;
  onDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragStart: (event: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (event: React.DragEvent<HTMLDivElement>) => void;
}

const CardTask = ({
  titleCard,
  taskOrder,
  onDragOver,
  onDragStart,
  onDrop,
}: CardTaskProps) => {
  return (
    <div
      draggable={true}
      className="card-task flex justify-between items-center p-3 rounded-lg border border-gray-200 hover:shadow-md transition-all cursor-move mt-4 drag-item"
      onDragOver={onDragOver}
      onDragStart={onDragStart}
      onDrop={onDrop}
    >
      <h5>{titleCard}</h5>
      <p>{taskOrder}</p>
    </div>
  );
};

export default CardTask;
