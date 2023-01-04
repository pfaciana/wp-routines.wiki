
# \WP_Routines\Page::addTask
___
Add a Task to this Page

### Description
___

```php
public addTask ( string|array|callable|Task $task ) : Task
```

### Parameters
___
#### task
> **Required.** *(string|array|callable|Task)*  **Default: ['title' => 'Task #...', 'group' => 'Main', 'callback' => NULL, 'priority' => 10,]**
> 
> |Name|Type|Description|
> |---|---|---|
> |**title**|*(string)*|The title. **Default: 'Task #...'**|
> |**group**|*(string)*|The group the task is in. **Default: 'Main'**|
> |**callback**|*(callable)*|The function to be called to output the content for this task|
> |**priority**|*(int)*|The order priority in which the task is executed. **Default: 10**|

### Returns
___
*(Task)*

### See Also
___
* [\WP_Routines\Task](WP_Routines_Task)



___

[Go back to \WP_Routines\Page](WP_Routines_Page)