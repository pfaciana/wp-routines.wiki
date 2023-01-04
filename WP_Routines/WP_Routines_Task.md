
# \WP_Routines\Task
___
A class that represents a single function/task to be executed on a `Page`


## Synopsis
___

```php
namespace WP_Routines;

class Task {

  /* No Public Constants */

  /* No Public Properties */

  /* Public Methods */
  public __construct ( string|array|callable $config = [], callable|null $callback = NULL ) { }
  public getCallback ( callable $default = NULL ) : callable|null { }
  public getGroup ( string $default = NULL ) : string|null { }
  public getPage ( string $default = NULL ) : string|null { }
  public getPriority ( int $default = 10 ) : int { }
  public getTitle ( string $default = NULL ) : string|null { }

}  
```



## Table of Contents
___
### Methods
___
* [__construct](WP_Routines_Task~__construct) - Constructor
* [getCallback](WP_Routines_Task~getCallback) - Get the function called when the task is run
* [getGroup](WP_Routines_Task~getGroup) - Get the group the task is in
* [getPage](WP_Routines_Task~getPage) - Get the admin `menu_slug` for the page the task is on
* [getPriority](WP_Routines_Task~getPriority) - Get the order priority in which the task is executed
* [getTitle](WP_Routines_Task~getTitle) - Get the task title



___

[Go back to Table of Contents](Home)