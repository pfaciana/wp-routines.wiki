
# \WP_Routines\Routines::addPage
___
Add a Page to WP Routines

### Description
___

```php
public addPage ( string|array|callable $config ) : Page|FALSE
```

### Parameters
___
#### config
> **Required.** *(string|array|callable)*  **Default: ['menu_slug' => 'routines_console', 'parent_slug' => 'FALSE', 'menu_title' => 'Routines', 'page_title' => 'Routines Console', 'capability' => 'manage_options', 'icon_url' => 'dashicons-embed-generic', 'position' => 'FALSE', 'admin_menu_page' => 'TRUE', 'debug_bar_panel' => 'TRUE',]**
> 
> |Name|Type|Description|
> |---|---|---|
> |**menu_slug**|*(string)*|<b>Required.</b> The slug name to refer to this menu by. **Default: 'routines_console'**|
> |**parent_slug**|*(string,false)*|The slug name for the parent menu. **Default: 'FALSE'**|
> |**menu_title**|*(string)*|The text to be used for the men. **Default: 'Routines'**|
> |**page_title**|*(string)*|The text to be displayed in the title tags of the page. **Default: 'Routines Console'**|
> |**capability**|*(string)*|The capability required for this menu to be displayed to the user. **Default: 'manage_options'**|
> |**icon_url**|*(string)*|The URL to the icon or dashicon to be used for this menu. **Default: 'dashicons-embed-generic'**|
> |**position**|*(int,float,false)*|The position in the menu order this item should appear. **Default: 'FALSE'**|
> |**admin_menu_page**|*(bool)*|If this should create an admin menu page. **Default: 'TRUE'**|
> |**debug_bar_panel**|*(bool)*|If this should create a WP Debug Bar panel. **Default: 'TRUE'**|

### Returns
___
*(Page|FALSE)* the new Page added or FALSE on error

### See Also
___
* \WP_Routines\Page::__construct



___

[Go back to \WP_Routines\Routines](WP_Routines_Routines)