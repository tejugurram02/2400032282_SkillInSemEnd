import React, { useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([
    "Web Development",
    "Data Science",
    "Machine Learning",
    "Cyber Security",
    "Cloud Computing"
  ]);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newList = Array.from(courses);
    const [moved] = newList.splice(result.source.index, 1);
    newList.splice(result.destination.index, 0, moved);

    setCourses(newList);
  };

  return (
    <div className="App">
      <h2>Course List (Drag & Drop)</h2>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="courses">
          {(provided) => (
            <ul
              className="course-list"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {courses.map((course, index) => (
                <Draggable key={course} draggableId={course} index={index}>
                  {(provided) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="course-item"
                    >
                      {course}
                    </li>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>

      <h3>Updated Order:</h3>
      <pre>{JSON.stringify(courses, null, 2)}</pre>
    </div>
  );
}

export default App;
