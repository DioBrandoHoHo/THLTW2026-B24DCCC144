import React from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Tag } from 'antd';
import { useTasks, Task } from '@/hooks/useTasks';

const COLUMNS: { id: Task['status']; title: string }[] = [
	{ id: 'Todo', title: 'Cần làm' },
	{ id: 'InProgress', title: 'Đang làm' },
	{ id: 'Done', title: 'Hoàn thành' },
];

const Kanban: React.FC = () => {
	const { tasks, setTasks } = useTasks();

	const onDragEnd = (result: DropResult) => {
		const { source, destination } = result;
		if (!destination) return;

		if (source.droppableId === destination.droppableId && source.index === destination.index) return;

		const newTasks = Array.from(tasks);
		const draggedTask = newTasks.find((t) => t.id === result.draggableId);

		if (draggedTask) {
			draggedTask.status = destination.droppableId as Task['status'];
			setTasks([...newTasks]); // Force re-render and save to localStorage
		}
	};

	return (
		<div style={{ padding: 24 }}>
			<h2>Kanban Board</h2>
			<DragDropContext onDragEnd={onDragEnd}>
				<div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
					{COLUMNS.map((col) => (
						<Droppable droppableId={col.id} key={col.id}>
							{(provided) => (
								<div
									{...provided.droppableProps}
									ref={provided.innerRef}
									style={{ flex: 1, background: '#f0f2f5', padding: 16, borderRadius: 8, minHeight: 400 }}
								>
									<h3>{col.title}</h3>
									{tasks
										.filter((t) => t.status === col.id)
										.map((task, index) => (
											<Draggable draggableId={task.id} index={index} key={task.id}>
												{(dragProvided) => (
													<div
														ref={dragProvided.innerRef}
														{...dragProvided.draggableProps}
														{...dragProvided.dragHandleProps}
														style={{
															marginBottom: 8,
															...dragProvided.draggableProps.style,
														}}
													>
														<Card
															size='small'
															title={task.title}
															extra={
																<Tag
																	color={
																		task.priority === 'High' ? 'red' : task.priority === 'Medium' ? 'orange' : 'green'
																	}
																>
																	{task.priority}
																</Tag>
															}
														>
															<p>{task.description}</p>
															<small>Deadline: {task.deadline}</small>
														</Card>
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
};

export default Kanban;
