import { useState, useEffect } from 'react';
import dayjs from 'dayjs';

export interface Task {
	id: string;
	title: string;
	description: string;
	deadline: string; // ISO format
	priority: 'High' | 'Medium' | 'Low';
	status: 'Todo' | 'InProgress' | 'Done';
	tags: string[];
}

export const useTasks = () => {
	const [tasks, setTasks] = useState<Task[]>(() => {
		const savedTasks = localStorage.getItem('tasks_data');
		if (savedTasks) {
			return JSON.parse(savedTasks);
		}
		return [];
	});

	useEffect(() => {
		localStorage.setItem('tasks_data', JSON.stringify(tasks));
	}, [tasks]);

	const addTask = (task: Task) => setTasks([...tasks, task]);

	const updateTask = (updatedTask: Task) => {
		setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
	};

	const deleteTask = (id: string) => setTasks(tasks.filter((t) => t.id !== id));

	const updateTaskStatus = (id: string, newStatus: Task['status']) => {
		setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
	};

	return { tasks, addTask, updateTask, deleteTask, updateTaskStatus, setTasks };
};
