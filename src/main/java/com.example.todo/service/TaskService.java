
package com.example.todo.service;

import com.example.todo.entity.Task;
import com.example.todo.repository.TaskRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    public List<Task> getAllTasks() {
        return repository.findAll();
    }

    public Task addTask(Task task) {
        return repository.save(task);
    }

    public Task updateTask(Long id, Task task) {
        Task oldTask = repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Task not found"));

        oldTask.setTitle(task.getTitle());
        oldTask.setCompleted(task.isCompleted());

        return repository.save(oldTask);
    }

    public void deleteTask(Long id) {
        repository.deleteById(id);
    }
}
