
# \WP_Routines\Tasks
___
This is an abstract class. When extended represents a group of `Task`s on a `Page`


## Synopsis
___

```php
namespace WP_Routines;

abstract class Tasks {

  /* No Public Constants */

  /* No Public Properties */

  /* Public Methods */
  public __construct ( array $config = [] ) { }
  public getCallbacks (  ) : callable[] { }
  public getGroup ( string $default = NULL ) : string|null { }
  public getPage ( string|array|Page|null $default = NULL ) : string|array|Page|null { }
  public getPriority ( int $default = 10 ) : int { }

}  
```



## Table of Contents
___
### Methods
___
* [__construct](WP_Routines_Tasks~__construct) - Constructor
* [getCallbacks](WP_Routines_Tasks~getCallbacks) - Get all the functions/tasks that are included in this group
* [getGroup](WP_Routines_Tasks~getGroup) - Get the name of this group
* [getPage](WP_Routines_Tasks~getPage) - Get the page this group is on
* [getPriority](WP_Routines_Tasks~getPriority) - Get the priority for this group on a `Page`



___

[Go back to Table of Contents](Home)