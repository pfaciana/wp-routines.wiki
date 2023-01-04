
# \WP_Routines\Routines
___
A collection of `Page`s


## Synopsis
___

```php
namespace WP_Routines;

class Routines {

  /* No Public Constants */

  /* No Public Properties */

  /* Public Methods */
  public addPage ( string|array|callable $config ) : Page|FALSE { }
  public addTask ( string|array|callable $config = [], callable|null $callback = NULL ) : Task { }
  public addTasks ( Tasks $tasks ) : Tasks { }
  public get_instance (  ) : Routines { }

}  
```



## Table of Contents
___
### Methods
___
* [addPage](WP_Routines_Routines~addPage) - Add a Page to WP Routines
* [addTask](WP_Routines_Routines~addTask) - Add a Task to WP Routines
* [addTasks](WP_Routines_Routines~addTasks) - Add a Tasks inherited class to WP Routines
* [get_instance](WP_Routines_Routines~get_instance) - Get the singleton


### Examples
___
#### Example #1
```php
# Using WP Routines...
add_action( 'wp_routines', function ( WP_Routines\Routines $routines ) {
    $page = $routines->addPage( [ ...$some_config ] );
} );
```



___

[Go back to Table of Contents](Home)