
# \WP_Routines\Page
___
A collection of task groups or `Tasks`


## Synopsis
___

```php
namespace WP_Routines;

class Page {

  /* Public Constants */
  public DEFAULT_SLUG = 'routines_console';

  /* No Public Properties */

  /* Public Methods */
  public __construct ( array|Page $config = [] ) { }
  public addTask ( string|array|callable|Task $task ) : Task { }
  public addTasks ( Tasks $tasks ) : void { }
  public debug_bar_panels ( Panel[] $panels ) : Panel[] { }
  public get ( string|null $key = NULL, mixed|null $default = NULL ) : mixed { }
  public registerAjax (  ) : void { }
  public render (  ) : void { }
  public set ( array|Page $config = [] ) : array { }
  public setUpAdminPage (  ) : void|false { }

}  
```



## Table of Contents
___
### Constants
___
* [DEFAULT_SLUG](WP_Routines_Page~DEFAULT_SLUG) - The default $menu_slug used when building an admin page

### Methods
___
* [__construct](WP_Routines_Page~__construct) - Constructor
* [addTask](WP_Routines_Page~addTask) - Add a Task to this Page
* [addTasks](WP_Routines_Page~addTasks) - Add a task group to this page
* [debug_bar_panels](WP_Routines_Page~debug_bar_panels) - Add the WP Routines Panel to WP Debug Bar
* [get](WP_Routines_Page~get) - Getter
* [registerAjax](WP_Routines_Page~registerAjax) - Registers all task methods for ajax requests coming from the browser console
* [render](WP_Routines_Page~render) - Display the page content
* [set](WP_Routines_Page~set) - Setter
* [setUpAdminPage](WP_Routines_Page~setUpAdminPage) - Adds the admin pages


### Examples
___
#### Example #1
```php
# Available Page Hooks

// Set the `max_execution_time` globally or for a specific task
apply_filters( "global_exec_time", 720, (int) ini_get( 'max_execution_time' ) );
apply_filters( "{$action}_exec_time", $global_exec_time, (int) ini_get( 'max_execution_time' ) );

// Set the `memory_limit` globally or for a specific task
apply_filters( "global_memory_limit", '512M', ini_get( 'memory_limit' ) );
apply_filters( "{$action}_memory_limit", $global_memory_limit, ini_get( 'memory_limit' ) );

// Disable the header message at the top of the console globally or for a specific task
apply_filters( "wp_routines_pre_task", TRUE, $stream )
apply_filters( "wp_routines_pre_{$action}", $wp_routines_pre_task, $stream ) );

// Disable the footer message and close the stream globally or for a specific task
apply_filters( "wp_routines_post_task", TRUE, $stream )
apply_filters( "wp_routines_post_{$action}", $wp_routines_post_task, $stream ) );

// NOTES:

// $action is the sanitized concatenation of the $group_name and the $task_title.
// For example, if the task's group is `Main` and the title is `Task #1`, then the $action is `main_task_1`
// So to disable the console header message for only `Main > Task #1` you write...
// add_filter( 'wp_routines_pre_main_task_1' , function ( $enable ) { return FALSE; } );

// Since the title is auto-generated from the method name, if the `Task` was created automatically from a `Tasks` class, and the title was not overwritten, then you might have
// add_filter( 'wp_routines_pre_main_wp_ajax_import_data' , '__return_false' );
```



___

[Go back to Table of Contents](Home)