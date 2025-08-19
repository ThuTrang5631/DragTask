import { useState } from "react";
import CardTask from "./components/CardTask";

// Interface cho Task
interface Task {
  id: number;
  title: string;
  priority: string;
  completed: boolean;
  order?: number;
}

// Interface cho Section
interface Section {
  id: string;
  title: string;
  className: string;
  tasks: Task[];
}

const initialData: Section[] = [
  {
    id: "N",
    title: "Now",
    className: "border-indigo-500",
    tasks: [
      {
        id: 1,
        title: "Reply to urgent messages",
        priority: "high",
        completed: false,
      },
      {
        id: 2,
        title: "Make coffee to stay awake",
        priority: "medium",
        completed: false,
      },
      {
        id: 3,
        title: "Check today's schedule",
        priority: "medium",
        completed: true,
      },
    ],
  },
  {
    id: "D",
    title: "Day",
    className: "border-purple-500",
    tasks: [
      {
        id: 1,
        title: "Go grocery shopping",
        priority: "high",
        completed: false,
      },
      { id: 2, title: "Cook lunch", priority: "medium", completed: false },
      { id: 3, title: "Do laundry", priority: "medium", completed: false },
      { id: 4, title: "Clean up bedroom", priority: "low", completed: false },
      { id: 5, title: "Call parents", priority: "medium", completed: true },
    ],
  },
  {
    id: "W",
    title: "Week",
    className: "border-sky-500",
    tasks: [
      { id: 1, title: "Get a haircut", priority: "low", completed: false },
      {
        id: 2,
        title: "Pay utility bills",
        priority: "high",
        completed: false,
      },
      {
        id: 3,
        title: "Buy winter clothes",
        priority: "medium",
        completed: false,
      },
      {
        id: 4,
        title: "Driving lessons (3 sessions)",
        priority: "medium",
        completed: false,
      },
      {
        id: 5,
        title: "Deep clean the house",
        priority: "low",
        completed: false,
      },
      { id: 6, title: "Read new book", priority: "low", completed: true },
    ],
  },
  {
    id: "M",
    title: "Month",
    className: "border-rose-500",
    tasks: [
      {
        id: 1,
        title: "Annual health checkup",
        priority: "high",
        completed: false,
      },
      {
        id: 2,
        title: "Plan holiday trip",
        priority: "medium",
        completed: false,
      },
      {
        id: 3,
        title: "Save money for laptop",
        priority: "high",
        completed: false,
      },
      {
        id: 4,
        title: "Learn new cooking recipes",
        priority: "low",
        completed: false,
      },
      { id: 5, title: "Redecorate room", priority: "low", completed: false },
    ],
  },
];

function App() {
  const [data, setData] = useState(initialData);
  const [draggedTask, setDraggedTask] = useState<{
    task: Task;
    sourceDraggedSection: string;
    sourceDraggedIndex: number;
  } | null>(null);

  // improve lưu hết 3 thông tin khi gọi hàm
  const handleDragStart = (
    _e: React.DragEvent<HTMLDivElement>,
    task: Task,
    sourceDraggedSection: string
  ) => {
    // tìm section đang bắt đầu kéo
    const sourceSection = data.find(
      (section) => section.id === sourceDraggedSection
    );
    // tìm đúng index của task đang kéo
    const sourceDraggedIndex =
      sourceSection?.tasks.findIndex((t) => t.id === task.id) ?? -1;

    setDraggedTask({
      task,
      sourceDraggedSection: sourceDraggedSection,
      sourceDraggedIndex,
    });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    // hiển thị icon di chuyển kéo từ 1 điểm => điểm khác
    e.dataTransfer.dropEffect = "move";
  };

  const handleDropTask = (
    e: React.DragEvent<HTMLDivElement>,
    taskIndex: number,
    targetSection: string
  ) => {
    e.preventDefault();

    if (!draggedTask) return;

    const { task, sourceDraggedSection, sourceDraggedIndex } = draggedTask;
    console.log(
      "task",
      task,
      "sourceDraggedSection",
      sourceDraggedSection,
      "sourceDraggedIndex",
      sourceDraggedIndex
    );
    // TH: kéo task trong cùng section và source kéo về đúng vị trí
    if (
      sourceDraggedSection === targetSection &&
      sourceDraggedIndex === taskIndex
    ) {
      setDraggedTask(null);
      return;
    }

    const newData = [...data];
    console.log("newTasks", newData);

    // TH: kéo task trong cùng 1 section

    if (sourceDraggedSection === targetSection) {
      console.log("cùng 1 section");

      const sectionIndex = newData.findIndex(
        (s) => s.id === sourceDraggedSection
      );
      console.log("sectionIndex", sectionIndex);

      const sectionTasks = [...newData[sectionIndex].tasks];
      console.log("sectionTasks", sectionTasks);

      // Thực hiện hoán đổi vị trí giữa 2 task
      const targetTask = sectionTasks[taskIndex];

      // Hoán đổi vị trí
      sectionTasks[sourceDraggedIndex] = targetTask;
      sectionTasks[taskIndex] = task;

      console.log("sectionTasks after swap", sectionTasks);

      // Cập nhật lại ID cho tasks trong section
      newData[sectionIndex].tasks = sectionTasks.map((task, index) => {
        return {
          ...task,
          id: index + 1,
        };
      });
    }

    setData(newData);
  };

  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      {data?.map((item) => {
        return (
          <div
            className={`bg-white border-1 rounded-lg shadow-lg overflow-hidden p-6 ${item?.className}`}
            key={item?.title}
            // onDragOver={handleDragOver}
            // onDrop={(e) => handleDropOnSection(e, item.id)}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              {item?.title}
            </h3>
            {item?.tasks?.map((task, taskIndex) => {
              return (
                <div key={`${item.id}-${task.id}`}>
                  <CardTask
                    titleCard={task?.title}
                    taskOrder={`${item?.id}${task?.id}`}
                    onDragOver={handleDragOver}
                    onDragStart={(e) => handleDragStart(e, task, item.id)}
                    onDrop={(e) => handleDropTask(e, taskIndex, item.id)}
                  />
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default App;
