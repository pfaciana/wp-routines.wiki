
# \WP_Routines\Stream::getTimeRemaining
___
Get the time remaining time in seconds for the current script.

### Description
___

```php
public getTimeRemaining ( int $maxExecutionTime = NULL, float $fallbackStartTime = NULL ) : int
```

Takes the maximum execution time for a script and subtracts how long the script has been running. This can be used to see how much time is left and decide if there extra time for an additional process.

### Parameters
___
#### maxExecutionTime
> **Optional.** *(int)* How many seconds a script will run before it terminates.  **Default: 'PHP INI `max_execution_time`'**
#### fallbackStartTime
> **Optional.** *(float)* Unix timestamp (in seconds) for the start of the script.  **Default: 'WP_START_TIMESTAMP'**

### Returns
___
*(int)* Seconds left in the script before termination


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)