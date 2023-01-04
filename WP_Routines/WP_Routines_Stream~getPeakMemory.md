
# \WP_Routines\Stream::getPeakMemory
___
Returns the peak of memory allocated by PHP

### Description
___

```php
public getPeakMemory ( bool $real_usage = TRUE, bool $inMB = TRUE ) : int
```

This can be used at the end of a script, or process, to determine if there was a memory leak or bad code.

### Parameters
___
#### real_usage
> **Optional.** *(bool)* Get the real size of memory allocated from system  **Default: TRUE**
#### inMB
> **Optional.** *(bool)* Should the response be in Megabytes or bytes  **Default: TRUE**

### Returns
___
*(int)* the memory peak


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)