import React, { useState, useEffect } from "react";
import "./Home.css";
import deleteBtn from "../assets/img/deleteBtn.png";

const Home = () => {
  // states
  const [userInput, setUserInput] = useState("");
  // localstorage lazy initializer

  const [updateList, setUpdateList] = useState(() => {
    const savedData = localStorage.getItem("taskList");
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(updateList));
  }, [updateList]);

  const handleListUpdate = () => {
    if (!userInput) {
      alert("Input filed must not be empty");
    } else {
      const task = {
        id: Date.now(),
        text: userInput,
      };
      setUpdateList([...updateList, task]);
      console.log(task);
    }
    setUserInput("");
  };

  const handleDelete = (idOnDelete) => {
    const newUpdatedList = updateList.filter((task) => task.id !== idOnDelete);
    setUpdateList(newUpdatedList);
    console.log(newUpdatedList);
  };

  return (
    <main className="container bg-amber-900">
      <div className="inputsection">
        <div className="taskinput">
          <input type="text" placeholder="Enter new task" maxLength={40} value={userInput} onChange={(e) => setUserInput(e.target.value)} />
          <button type="button" className="btn-add bg-orange-600 text-white" onClick={handleListUpdate}>
            Add
          </button>
        </div>
      </div>

      <hr className="text-white" />

      {/* view section */}
      <section className="viewTask">
        <ul className="taskList flex flex-col gap-5">
          {updateList.map((task) => (
            <li className="flex justify-between" key={task.id}>
              <p className="task bg-amber-100 text-black font-bold w-120 rounded">{task.text}</p>
              <img src={deleteBtn} alt="delete" onClick={() => handleDelete(task.id)} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default Home;
