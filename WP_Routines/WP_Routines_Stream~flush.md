
# \WP_Routines\Stream::flush
___
Flush the current buffer and send it to the console

### Description
___

```php
public flush ( int|bool $newLineAfter = FALSE, int|bool $newLineBefore = FALSE ) : void
```

This is very similar to writing $stream->send( '', FALSE ); The difference being that `send` does not end the buffer, but this does.

### Parameters
___
#### newLineAfter
> **Optional.** *(int|bool)* Number of new lines to add to the end of the buffer. Booleans get convertted to int.  **Default: 0**
#### newLineBefore
> **Optional.** *(int|bool)* Number of new lines to add to the beginning of the buffer. Booleans get convertted to int.  **Default: 0**

### Returns
___
*(void)*


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)