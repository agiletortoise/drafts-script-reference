/**
 * Get current location information, if location permissions have been granted to Drafts.
 * 
 * @example

```javascript
* let long = Location.currentLongitude()
* let lat = Location.currentLatitide()
* ```
*/
declare class Location {
    private constructor()
    /**
     * Current longitude
     */
    static currentLongitude(): number

    /**
     * Current latitude.
     */
    static currentLatitude(): number
}
