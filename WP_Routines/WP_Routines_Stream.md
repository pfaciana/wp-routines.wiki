
# \WP_Routines\Stream
___
The layer that communicates with the ajax call to stream data


## Synopsis
___

```php
namespace WP_Routines;

class Stream {

  /* No Public Constants */

  /* No Public Properties */

  /* Public Methods */
  public __construct ( int $defaultExecTime = 720, int|string $defaultMemoryLimit = '512M' ) { }
  public getMaxExecutionTime (  ) : int { }
  public getMemory ( bool $real_usage = FALSE, bool $inMB = TRUE ) : int { }
  public getMemoryLimit (  ) : int|string { }
  public getPeakMemory ( bool $real_usage = TRUE, bool $inMB = TRUE ) : int { }
  public getTimeElapsed ( int $precision = 3, float $fallbackStartTime = NULL ) : int { }
  public getTimeRemaining ( int $maxExecutionTime = NULL, float $fallbackStartTime = NULL ) : int { }
  public output ( string $content, int|bool $newLineAfter = TRUE, int|bool $newLineBefore = FALSE ) : bool { }
  public send ( int|bool $newLineAfter = FALSE, int|bool $newLineBefore = FALSE ) : void { }
  public start ( bool $showMessage = TRUE ) : void { }
  public stop ( bool $showMessage = TRUE ) : void { }

}  
```



## Table of Contents
___
### Methods
___
* [__construct](WP_Routines_Stream~__construct) - Constructor
* [getMaxExecutionTime](WP_Routines_Stream~getMaxExecutionTime) - Get the number seconds a script will run before it terminates.
* [getMemory](WP_Routines_Stream~getMemory) - Returns the amount of memory allocated to PHP
* [getMemoryLimit](WP_Routines_Stream~getMemoryLimit) - Get the maximum amount of memory in bytes that a script is allowed to allocate
* [getPeakMemory](WP_Routines_Stream~getPeakMemory) - Returns the peak of memory allocated by PHP
* [getTimeElapsed](WP_Routines_Stream~getTimeElapsed) - Get the elapsed time in seconds since the script has started
* [getTimeRemaining](WP_Routines_Stream~getTimeRemaining) - Get the time remaining time in seconds for the current script.
* [output](WP_Routines_Stream~output) - Send some text to the console
* [send](WP_Routines_Stream~send) - Flush the current buffer and send it to the console
* [start](WP_Routines_Stream~start) - Start the Task Stream and display the script Memory Limit and Max Execution Time
* [stop](WP_Routines_Stream~stop) - Close the Task Stream and display the Peak Memory Usage and the Execution Time



___

[Go back to Table of Contents](Home)