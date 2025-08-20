import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const initialData = {
  todo: [{ id: "1", title: "Sample Task" }],
  inprogress: [],
  done: [],
};

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("board");
    return saved ? JSON.parse(saved) : initialData;
  });
  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("board", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!title.trim()) return;
    const newTask = { id: Date.now().toString(), title };
    setTasks({ ...tasks, todo: [...tasks.todo, newTask] });
    setTitle("");
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const sourceCol = result.source.droppableId;
    const destCol = result.destination.droppableId;

    const sourceTasks = [...tasks[sourceCol]];
    const [moved] = sourceTasks.splice(result.source.index, 1);
    const destTasks = [...tasks[destCol]];
    destTasks.splice(result.destination.index, 0, moved);

    setTasks({
      ...tasks,
      [sourceCol]: sourceTasks,
      [destCol]: destTasks,
    });
  };

  return (
    <div style={{ background:"hsla(300, 72%, 75%, 0.10)",height:"100vh" }}>
       <div style={{background:"purple",width:"100%",height:"5rem",display:"flex",justifyContent:"center",
        alignItems:"center",color:"white"
       }}><h2 >Task Board</h2></div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New Task"
        style={{margin:20}}
      />
      <button onClick={addTask}>Add</button>

      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: "flex", gap: "20px", marginTop: 20 }}>
          {["todo", "inprogress", "done"].map((col) => (
            <Droppable droppableId={col} key={col}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    flex: 1,
                    minHeight: "200px",
                    background: "#f4f4f4",
                    padding: 10,
                  }}
                >
                  <h3>
                    {col === "todo"
                      ? "To-Do"
                      : col === "inprogress"
                      ? "In Progress"
                      : "Done"}
                  </h3>
                  {tasks[col].map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            padding: "8px",
                            margin: "4px 0",
                            background: "white",
                            border: "1px solid #ccc",
                            ...provided.draggableProps.style,
                          }}
                        >
                          {task.title}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
