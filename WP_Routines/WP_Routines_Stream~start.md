
# \WP_Routines\Stream::start
___
Start the Task Stream and display the script Memory Limit and Max Execution Time

### Description
___

```php
public start ( bool $showMessage = TRUE ) : void
```

You may want to disable the header message because it flushes the buffer and prevent the sending of an additional headers. For example, the WP Debug Bar's `console::log` uses the headers to send data to Kint. If the headers are already sent, then `console::log` would not be able to send the debug data.

### Parameters
___
#### showMessage
> **Optional.** *(bool)* Display the header message at the top of the console  **Default: TRUE**

### Returns
___
*(void)*


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)