
# \WP_Routines\Tasks::__construct
___
Constructor

### Description
___

```php
public __construct ( array $config = [] )
```

### Parameters
___
#### config
> **Optional.** *(array)*  **Default: ['page' => ['menu_slug' => 'routines_console', 'parent_slug' => 'FALSE', 'menu_title' => 'Routines', 'page_title' => 'Routines Console', 'capability' => 'manage_options', 'icon_url' => 'dashicons-embed-generic', 'position' => 'FALSE', 'admin_menu_page' => 'TRUE', 'debug_bar_panel' => 'TRUE',], 'group' => '', 'priority' => 10, 'taskPrefix' => 'wp_ajax_', 'titles' => [], 'crons' => [], 'cronActionPrefix' => 'routine_tasks_', 'disablePost' => 'FALSE', 'disablePre' => 'FALSE',]**
> 
> |Name|Type|Description|
> |---|---|---|
> |**page**|*(string,array,Page)*|<table><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td>**menu_slug**</td><td>*(string)*</td><td><b>Required.</b> The slug name to refer to this menu by. **Default: 'routines_console'**</td></tr><tr><td>**parent_slug**</td><td>*(string,false)*</td><td>The slug name for the parent menu. **Default: 'FALSE'**</td></tr><tr><td>**menu_title**</td><td>*(string)*</td><td>The text to be used for the men. **Default: 'Routines'**</td></tr><tr><td>**page_title**</td><td>*(string)*</td><td>The text to be displayed in the title tags of the page. **Default: 'Routines Console'**</td></tr><tr><td>**capability**</td><td>*(string)*</td><td>The capability required for this menu to be displayed to the user. **Default: 'manage_options'**</td></tr><tr><td>**icon_url**</td><td>*(string)*</td><td>The URL to the icon or dashicon to be used for this menu. **Default: 'dashicons-embed-generic'**</td></tr><tr><td>**position**</td><td>*(int,float,false)*</td><td>The position in the menu order this item should appear. **Default: 'FALSE'**</td></tr><tr><td>**admin_menu_page**</td><td>*(bool)*</td><td>If this should create an admin menu page. **Default: 'TRUE'**</td></tr><tr><td>**debug_bar_panel**</td><td>*(bool)*</td><td>If this should create a WP Debug Bar panel. **Default: 'TRUE'**</td></tr></tbody></table>|
> |**group**|*(string)*|The name of this group|
> |**priority**|*(int)*|The priority of this group. **Default: 10**|
> |**taskPrefix**|*(string)*|The prefix a method should have to be registered as a task. **Default: 'wp_ajax_'**|
> |**titles**|*(array)*|Optional task title override. **Default: []**|
> |**crons**|*(array[])*|List of methods to be registered as cron events. **Default: []**|
> |**cronActionPrefix**|*(string)*|The prefix to the $cronAction hook. **Default: 'routine_tasks_'**|
> |**disablePost**|*(bool)*|Disable the Stream::stop(). **Default: 'FALSE'**|
> |**disablePre**|*(bool)*|Disable the Stream::start(). **Default: 'FALSE'**|

### See Also
___
* \WP_Routines\Tasks::getPage



___

[Go back to \WP_Routines\Tasks](WP_Routines_Tasks)