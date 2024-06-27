import pako from 'pako'
import { Base64 } from 'js-base64'

export default {
  unzip (b64Data) {
    // Base64 to Uint8Arr
    let binData = Base64.toUint8Array(b64Data)
    // unzip
    let data = pako.inflate(binData)
    // Convert gunzipped byteArray back to ascii string:
    let res = ''
    let chunk = 16 * 1024
    let i = 0
    for (let len = data.length / chunk; i < len; i++) {
      res += String.fromCharCode.apply(null, data.slice(i * chunk, (i + 1) * chunk))
    }
    res += String.fromCharCode.apply(null, data.slice(i * chunk))
    return decodeURIComponent(escape(res))
  },
  zip (str) {
    let binaryString = pako.gzip(str, { to: 'string' })
    return btoa(binaryString)
  }
}
