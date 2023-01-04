
# \WP_Routines\Routines::addTask
___
Add a Task to WP Routines

### Description
___

```php
public addTask ( string|array|callable $config = [], callable|null $callback = NULL ) : Task
```

Arguments are identical to new Task(...arguments)

### Parameters
___
#### config
> **Optional.** *(string|array|callable)*  **Default: ['title' => 'Task #...', 'page' => ['menu_slug' => 'routines_console', 'parent_slug' => 'FALSE', 'menu_title' => 'Routines', 'page_title' => 'Routines Console', 'capability' => 'manage_options', 'icon_url' => 'dashicons-embed-generic', 'position' => 'FALSE', 'admin_menu_page' => 'TRUE', 'debug_bar_panel' => 'TRUE',], 'group' => 'Main', 'callback' => NULL, 'priority' => 10,]**
> 
> |Name|Type|Description|
> |---|---|---|
> |**title**|*(string)*|The title. **Default: 'Task #...'**|
> |**page**|*(string,array)*|The page config.<table><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td>**menu_slug**</td><td>*(string)*</td><td>The slug name to refer to this menu by. **Default: 'routines_console'**</td></tr><tr><td>**parent_slug**</td><td>*(string,false)*</td><td>The slug name for the parent menu. **Default: 'FALSE'**</td></tr><tr><td>**menu_title**</td><td>*(string)*</td><td>The text to be used for the men. **Default: 'Routines'**</td></tr><tr><td>**page_title**</td><td>*(string)*</td><td>The text to be displayed in the title tags of the page. **Default: 'Routines Console'**</td></tr><tr><td>**capability**</td><td>*(string)*</td><td>The capability required for this menu to be displayed to the user. **Default: 'manage_options'**</td></tr><tr><td>**icon_url**</td><td>*(string)*</td><td>The URL to the icon or dashicon to be used for this menu. **Default: 'dashicons-embed-generic'**</td></tr><tr><td>**position**</td><td>*(int,float,false)*</td><td>The position in the menu order this item should appear. **Default: 'FALSE'**</td></tr><tr><td>**admin_menu_page**</td><td>*(bool)*</td><td>If this should create an admin menu page. **Default: 'TRUE'**</td></tr><tr><td>**debug_bar_panel**</td><td>*(bool)*</td><td>If this should create a WP Debug Bar panel. **Default: 'TRUE'**</td></tr></tbody></table>|
> |**group**|*(string)*|The group the task is in. **Default: 'Main'**|
> |**callback**|*(callable)*|The function to be called to output the content for this task|
> |**priority**|*(int)*|The order priority in which the task is executed. **Default: 10**|
#### callback
> **Optional.** *(callable|null)* The function called when the task is run  **Default: NULL**

### Returns
___
*(Task)*

### See Also
___
* \WP_Routines\Task::__construct



___

[Go back to \WP_Routines\Routines](WP_Routines_Routines)