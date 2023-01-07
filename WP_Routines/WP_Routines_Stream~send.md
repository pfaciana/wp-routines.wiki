
# \WP_Routines\Stream::send
___
Send some text to the console

### Description
___

```php
public send ( string $content, int|bool $newLineAfter = TRUE, int|bool $newLineBefore = FALSE ) : bool
```

### Parameters
___
#### content
> **Required.** *(string)* The text (can be HTML) to send to client
#### newLineAfter
> **Optional.** *(int|bool)* Number of new lines to add to the end of the buffer. Booleans get convertted to int.  **Default: 1**
#### newLineBefore
> **Optional.** *(int|bool)* Number of new lines to add to the beginning of the buffer. Booleans get convertted to int.  **Default: 0**

### Returns
___
*(bool)* TRUE on success

### Examples
___
#### Example #1
```php
// A spinning asterisk
for ( $i = 1; $i <= 5; $i++ ) {
    $stream->send( "\a-" );
    usleep( 100000 );
    $stream->send( "\a\\" );
    usleep( 100000 );
    $stream->send( "\a|" );
    usleep( 100000 );
    $stream->send( "\a/" );
    usleep( 100000 );
}

// Outputs
- (pause) \ (pause) | (pause) / (pause) x5
```
#### Example #2
```php
// A text progress bar
$stream->flush( 3 );
for ( $i = 1; $i <= 100; $i++ ) {
   $stream->send( "\a\a{$i}&percnt;" );
   $stream->send( '[', 0 );
   for ( $j = 1; $j <= 100; $j++ ) {
       $stream->send( $j < $i || $i == 100 ? "=" : ( $j == $i ? '>' : " " ), 0 );
   }
   $stream->send( ']' );
}

// Outputs...
90%
[=========================================================================================>          ]
```


### Notes
___

> **Note:** <b>Special Chars</b>  
> There currently are two arbitrary characters that manipulate the buffer output in a particular way.
Those chars are `\a` and `\b`. If you send those to the buffer, the browser console will interpret those as an instruction.
`\a` tells the console position to go to the beginning of the previous line, deleting everything
that was on current line and on the one before. `\b` tells the console position to go to the
end of the previous line, deleting anything on the current line.




___

[Go back to \WP_Routines\Stream](WP_Routines_Stream)