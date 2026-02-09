import { useRef, useState, useEffect } from "react";
//Game 2 JSX File
//TO-DO LIST


//Main Function
export function Game2() {

    const inputTitleRef = useRef(null);
    const inputDescriptionRef = useRef(null);
    const toDoListRef = useRef(null);
    const addDataRef = useRef(null);
    const taskSectionRef = useRef(null);

    const [tasks, setTasks] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);


    //toggle adding window and main task window
    function handleBackground() {
        if (toDoListRef.current && addDataRef.current) {
            toDoListRef.current.classList.toggle("hidden");
            addDataRef.current.classList.toggle("hidden");
        }
        setShowAddForm(!showAddForm);
    }

    //handle final adding to section
    function handleAddingTask() {
        const title = inputTitleRef.current?.value || "";
        const description = inputDescriptionRef.current?.value || "";

        if (!title) {
            alert("Please Enter Atleast Title");
            return;
        }


        setTasks([...tasks, { title, description }]);

        if (inputTitleRef.current) inputTitleRef.current.value = "";
        if (inputDescriptionRef.current) inputDescriptionRef.current.value = "";
        handleBackground();
    }

    //Open window where user add section
    function addTask() {
        handleBackground();

    }

    //handle if user reject adding
    function handleCancalation() {
        handleBackground();
    }


    //to open delete task window
    function deleteTask(indexToDelete) {
        const updatedTasks = tasks.filter((_, index) => index !==indexToDelete);
        setTasks(updatedTasks);
    }


    return (
        <>
            <section ref={addDataRef} id="add-data" className="bg-gray-300 hidden border-4 border-black" >
                <fieldset className="my-6 border-4 py-4 grid grid-cols-2 text-lg">
                    <label className="flex h-[2cm] py-auto bg-purple-300 items-center justify-center" htmlFor="task-title">Add Title</label>
                    <input ref={inputTitleRef} placeholder="Enter Title Here" id="task-title" className="bg-purple-200 text-center" type="text" />
                    <label htmlfor="description" className="flex h-[3cm] bg-purple-200 text-center items-center justify-center">Add Description</label>
                    <textarea ref={inputDescriptionRef} placeholder="Enter Description Here" id="task-description" className=" bg-purple-300 text-center" rows={6} />
                </fieldset>
                <section className="flex justify-between">
                    <button onClick={handleCancalation} className="ml-4 text-xl p-2 border-4 border-yellow-300 bg-black ">Cancel</button>
                    <button onClick={handleAddingTask} className="mr-4 text-xl p-2 border-4 border-yellow-300 bg-black ">Done</button>
                </section>
            </section>

            <div ref={toDoListRef} id="to-do-list" className="h-[60vh] overflow-auto">

                <h1 className="text-center underline text-3xl font-extrabold ">TO - DO LIST</h1>
                <div>
                    <section className="flex justify-between bg-orange-500 text-gray-700 px-5 py-2 text-lg">
                        <button onClick={addTask} className="border-4 border-ridge border-black  px-2">Add Task</button>
                        
                    </section>

                    {/*List of Tasks */}
                    <section ref={taskSectionRef} className="overflow-auto">
                        <div>
                            {tasks.map((tasks, index) => (
                                <section key={index} className="flex justify-between mb-3">
                                    <div className="flex flex-nowrap">
                                        <label className="items-center space-x-2 cursor-pointer">
                                            <input type="checkbox" id="myCheck" className="mt-2 hidden peer" />
                                            <span className="mt-2 w-6 h-6 border-2 border-gray-600 rounded-md flex items-center justify-center peer-checked:bg-green-500">
                                                <svg className="hidden w-5 h-5 mt-2 z-1 text-green-800 peer-checked:block" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
                                                    <path d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                        </label>
                                        <div>
                                            <p className="text-[20px] ml-[1.5cm]">{tasks.title}</p>
                                            <p className="text-md ml-[1.5cm]">{tasks.description}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => deleteTask(index)}
                                        className="w-[10vw] mt-4 rounded h-[4vh] text-right text-sm p-0 border-2 border-red-500 bg-red-400 hover:bg-red-600 text-white"
                                    >
                                        Delete
                                    </button>
                                </section>
                            ))}


                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}


export default Game2;