
# \WP_Routines\Stream::getTimeElapsed
___
Get the elapsed time in seconds since the script has started

### Description
___

```php
public getTimeElapsed ( int $precision = 3, float $fallbackStartTime = NULL ) : int
```

### Parameters
___
#### precision
> **Optional.** *(int)* Decimal precision to round the seconds to  **Default: 3**
#### fallbackStartTime
> **Optional.** *(float)* Unix timestamp (in seconds) for the start of the script.  **Default: 'WP_START_TIMESTAMP'**

### Returns
___
*(int)* current execution time in seconds


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)