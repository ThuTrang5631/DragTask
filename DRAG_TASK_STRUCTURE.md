# 🎯 Drag Task - Cấu trúc Data Dynamic

## 📁 Cấu trúc File

```
src/
├── components/
│   └── CardTask/
│       └── index.tsx          # Component hiển thị task
├── hooks/
│   └── useTasks.ts           # Custom hook quản lý tasks
├── types/
│   └── Task.ts               # Type definitions
├── constants/
│   └── sections.ts           # Định nghĩa các sections
└── App.tsx                   # Main component
```

## 🔧 Cấu trúc Data

### Task Interface
```typescript
interface Task {
  id: string;              // ID duy nhất
  title: string;           // Tiêu đề task
  description?: string;    // Mô tả (optional)
  priority: "low" | "medium" | "high";  // Mức độ ưu tiên
  completed: boolean;      // Trạng thái hoàn thành
  sectionId: string;       // ID của section chứa task
}
```

### Section Interface
```typescript
interface Section {
  id: string;              // ID duy nhất
  title: string;           // Tên hiển thị
  className: string;       // CSS class cho styling
}
```

## 🎣 Custom Hook: useTasks

Hook này cung cấp tất cả functions cần thiết để quản lý tasks:

```typescript
const {
  tasks,                 // Mảng tất cả tasks
  moveTask,             // Di chuyển task giữa sections
  addTask,              // Thêm task mới
  deleteTask,           // Xóa task
  updateTask,           // Cập nhật task
  getTasksBySection,    // Lấy tasks theo section
} = useTasks();
```

## 🚀 Cách sử dụng cho Drag & Drop

### 1. Move Task giữa sections
```typescript
// Di chuyển task có id "task-1" sang section "day"
moveTask("task-1", "day");
```

### 2. Thêm Task mới
```typescript
addTask({
  title: "Task mới",
  description: "Mô tả task",
  priority: "high",
  completed: false,
  sectionId: "now"
});
```

### 3. Cập nhật Task
```typescript
// Đánh dấu task hoàn thành
updateTask("task-1", { completed: true });

// Thay đổi priority
updateTask("task-1", { priority: "low" });
```

### 4. Xóa Task
```typescript
deleteTask("task-1");
```

## 📊 Sample Data

Hiện tại có **18 tasks** được phân bổ như sau:
- **Now**: 3 tasks (urgent tasks)
- **Day**: 4 tasks (daily tasks)  
- **Week**: 5 tasks (weekly planning)
- **Month**: 6 tasks (monthly goals)

## 🎨 Styling

Mỗi section có màu riêng:
- **Now**: `border-indigo-500` (xanh indigo)
- **Day**: `border-purple-500` (tím)
- **Week**: `border-sky-500` (xanh sky)
- **Month**: `border-rose-500` (hồng)

## 🔄 Tích hợp Drag & Drop

Để tích hợp drag & drop, bạn có thể:

1. **Sử dụng react-beautiful-dnd**:
   ```bash
   npm install react-beautiful-dnd
   npm install --save-dev @types/react-beautiful-dnd
   ```

2. **Hoặc sử dụng @dnd-kit/core**:
   ```bash
   npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
   ```

3. **Trong onDragEnd callback**:
   ```typescript
   const handleDragEnd = (result) => {
     if (!result.destination) return;
     
     const { draggableId, destination } = result;
     moveTask(draggableId, destination.droppableId);
   };
   ```

## ✅ Ưu điểm của cấu trúc này

- ✨ **Dynamic**: Data có thể thay đổi real-time
- 🔄 **Flexible**: Dễ dàng move tasks giữa sections
- 🧩 **Modular**: Code được tách thành các file riêng biệt
- 🎯 **Type-safe**: Sử dụng TypeScript interfaces
- 🚀 **Performance**: Chỉ re-render khi cần thiết
- 🛠️ **Maintainable**: Dễ bảo trì và mở rộng