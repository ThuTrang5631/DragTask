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
    sourceSection: string;
    sourceIndex: number;
  } | null>(null);

  // const handleDragStart = (
  //   e: React.DragEvent<HTMLDivElement>,
  //   task: Task,
  //   sectionId: string
  // ) => {
  //   const sourceSection = data.find((section) => section.id === sectionId);
  //   const sourceIndex =
  //     sourceSection?.tasks.findIndex((t) => t.id === task.id) ?? -1;

  //   setDraggedTask({
  //     task,
  //     sourceSection: sectionId,
  //     sourceIndex,
  //   });

  //   // Thêm dữ liệu vào dataTransfer để hỗ trợ drag and drop
  //   e.dataTransfer.setData(
  //     "text/plain",
  //     JSON.stringify({ task, sectionId, sourceIndex })
  //   );
  //   e.dataTransfer.effectAllowed = "move";
  // };

  // improve lưu hết 3 thông tin khi gọi hàm
  const handleDragStart = (
    _e: React.DragEvent<HTMLDivElement>,
    task: Task,
    sectionId: string
  ) => {
    // tìm section đang bắt đầu kéo
    const sourceSection = data.find((section) => section.id === sectionId);
    // tìm đúng index của task đang kéo
    const sourceIndex =
      sourceSection?.tasks.findIndex((t) => t.id === task.id) ?? -1;

    setDraggedTask({
      task,
      sourceSection: sectionId,
      sourceIndex,
    });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    // hiển thị icon di chuyển kéo từ 1 điểm => điểm khác
    e.dataTransfer.dropEffect = "move";
  };

  // const handleDrop = (targetSectionId: string, targetTaskIndex?: number) => {
  //   if (!draggedTask) return;

  //   const { task, sourceSection, sourceIndex } = draggedTask;

  //   // Nếu thả vào cùng vị trí ban đầu thì không làm gì
  //   if (sourceSection === targetSectionId && sourceIndex === targetTaskIndex) {
  //     setDraggedTask(null);
  //     return;
  //   }

  //   setData((prevData) => {
  //     const newData = [...prevData];

  //     const sourceSectionIndex = newData.findIndex(
  //       (section) => section.id === sourceSection
  //     );

  //     const targetSectionIndex = newData.findIndex(
  //       (section) => section.id === targetSectionId
  //     );

  //     if (sourceSection === targetSectionId) {
  //       // Reorder trong cùng section
  //       const newTasks = [...newData[sourceSectionIndex].tasks];
  //       const draggedTaskItem = newTasks[sourceIndex];

  //       // Xóa task từ vị trí cũ
  //       newTasks.splice(sourceIndex, 1);

  //       // Tính toán vị trí insert
  //       let insertIndex =
  //         targetTaskIndex !== undefined ? targetTaskIndex : newTasks.length;

  //       // Điều chỉnh insertIndex nếu kéo từ trước đến sau trong cùng section
  //       if (targetTaskIndex !== undefined && sourceIndex < targetTaskIndex) {
  //         insertIndex = targetTaskIndex - 1;
  //       }

  //       // Thêm vào vị trí mới
  //       newTasks.splice(insertIndex, 0, draggedTaskItem);

  //       // Cập nhật lại ID
  //       newTasks.forEach((task, index) => {
  //         task.id = index + 1;
  //       });

  //       newData[sourceSectionIndex] = {
  //         ...newData[sourceSectionIndex],
  //         tasks: newTasks,
  //       };
  //     } else {
  //       // Di chuyển giữa các section khác nhau
  //       // Xóa task từ section nguồn
  //       const newSourceTasks = [...newData[sourceSectionIndex].tasks];
  //       newSourceTasks.splice(sourceIndex, 1);

  //       // Cập nhật lại ID cho section nguồn
  //       newSourceTasks.forEach((task, index) => {
  //         task.id = index + 1;
  //       });

  //       newData[sourceSectionIndex] = {
  //         ...newData[sourceSectionIndex],
  //         tasks: newSourceTasks,
  //       };

  //       // Thêm task vào section đích
  //       const newTargetTasks = [...newData[targetSectionIndex].tasks];
  //       const newTask = { ...task };
  //       const insertIndex =
  //         targetTaskIndex !== undefined
  //           ? targetTaskIndex
  //           : newTargetTasks.length;
  //       newTargetTasks.splice(insertIndex, 0, newTask);

  //       // Cập nhật lại ID cho section đích
  //       newTargetTasks.forEach((task, index) => {
  //         task.id = index + 1;
  //       });

  //       newData[targetSectionIndex] = {
  //         ...newData[targetSectionIndex],
  //         tasks: newTargetTasks,
  //       };
  //     }

  //     return newData;
  //   });

  //   setDraggedTask(null);
  // };

  const handleDropTask = (
    e: React.DragEvent<HTMLDivElement>,
    taskIndex: number,
    targetSectionId: string
  ) => {
    e.preventDefault();

    if (!draggedTask) return;

    const { task, sourceSection, sourceIndex } = draggedTask;
    console.log(
      "task",
      task,
      "sourceSection",
      sourceSection,
      "sourceIndex",
      sourceIndex
    );
    // TH: kéo task trong cùng section và source kéo về đúng vị trí
    if (sourceSection === targetSectionId && sourceIndex === taskIndex) {
      setDraggedTask(null);
      return;
    }

    const newData = [...data];
    console.log("newTasks", newData);

    // TH: kéo task trong cùng 1 section

    if (sourceSection === targetSectionId) {
      console.log("cùng 1 section");

      const sectionIndex = newData.findIndex((s) => s.id === sourceSection);
      console.log("sectionIndex", sectionIndex);

      const sectionTasks = [...newData[sectionIndex].tasks];
      console.log("sectionTasks", sectionTasks);

      // Thực hiện hoán đổi vị trí giữa 2 task
      const targetTask = sectionTasks[taskIndex];

      // Hoán đổi vị trí
      sectionTasks[sourceIndex] = targetTask;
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
                  {/* Drop zone trước task */}
                  {/* <div
                    className="h-2 transition-all duration-200 hover:bg-blue-100 rounded opacity-0 hover:opacity-100"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDropOnTask(e, item.id, taskIndex)}
                  /> */}
                  <CardTask
                    titleCard={task?.title}
                    taskOrder={`${item?.id}${task?.id}`}
                    onDragOver={handleDragOver}
                    onDragStart={(e) => handleDragStart(e, task, item.id)}
                    onDrop={(e) => handleDropTask(e, taskIndex, item?.id)}
                  />
                </div>
              );
            })}
            {/* Drop zone ở cuối section */}
            {/* <div
              className="h-4 transition-all duration-200 hover:bg-blue-100 rounded opacity-0 hover:opacity-100 mt-2"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropOnTask(e, item.id, item.tasks.length)}
            /> */}
            {/* Drop zone ở cuối section khi không có tasks
            {item.tasks.length === 0 && (
              <div
                className="h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-500 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, item.id, 0)}
              >
                Thả task vào đây
              </div>
            )} */}
          </div>
        );
      })}
    </div>
  );
}

export default App;
