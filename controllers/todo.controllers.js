import Item from "../models/Item.js";

async function getAllTodos(req, res) {
    const todos = await Item.find({"created_by": req.user._id});
    return res.json(todos);
}

async function getTodoById(req, res) {
    const itemId = req.params.itemId;
    const item = await Item.findOne({itemId});

    if (!item) {
        return res.status(404).json({"message": "Item Not Found"});
    }

    return res.json(item);
}

async function postTodo(req, res) {
    const { task_name } = req.body;
    
    if (!task_name || task_name === undefined) {
        return res.json({"message": "Invalid Input"});
    }
    const result = await Item.create({task_name, "created_by": req.user._id});

    return res.json(result);
}

async function putTodo(req, res) {
    const itemId = req.params.item;
    const { task_name, completed } = req.body; // have to modify for "completed"
    const item = await Item.findOneAndUpdate(
        {"_id": itemId},
        {$set: {task_name: task_name, completed: completed}}
    );

    if (!item) {
        return res.status(404).json({"message": "Item Not Found"});
    }
    return res.json(item);
}

export {
    getAllTodos,
    getTodoById,
    postTodo,
    putTodo
}
