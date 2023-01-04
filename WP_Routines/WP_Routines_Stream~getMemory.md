
# \WP_Routines\Stream::getMemory
___
Returns the amount of memory allocated to PHP

### Description
___

```php
public getMemory ( bool $real_usage = FALSE, bool $inMB = TRUE ) : int
```

This can be used to determine if there is code that is leaking memory or that is inefficient.

### Parameters
___
#### real_usage
> **Optional.** *(bool)* Get the real size of memory allocated from system  **Default: FALSE**
#### inMB
> **Optional.** *(bool)* Should the response be in Megabytes or bytes  **Default: TRUE**

### Returns
___
*(int)* the memory amount


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)