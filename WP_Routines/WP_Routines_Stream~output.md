
# \WP_Routines\Stream::output
___
Send some text to the console

### Description
___

```php
public output ( string $content, int|bool $newLineAfter = TRUE, int|bool $newLineBefore = FALSE ) : bool
```

### Parameters
___
#### content
> **Required.** *(string)* The text to send
#### newLineAfter
> **Optional.** *(int|bool)* Number of new lines to add to the end of the buffer. Booleans get convertted to int.  **Default: 1**
#### newLineBefore
> **Optional.** *(int|bool)* Number of new lines to add to the beginning of the buffer. Booleans get convertted to int.  **Default: 0**

### Returns
___
*(bool)* TRUE on success


___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)