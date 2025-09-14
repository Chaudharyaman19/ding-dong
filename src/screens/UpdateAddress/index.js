// import React from 'react'
// import AddNewAddressContent from '../../contents/addNewAddress/AddNewAddressContent'
// import { View } from 'react-native'

// const NewAddress = () => {
//   return (
//     <View style={{flex:1,backgroundColor:'#F3F3F3'}}>
//       <AddNewAddressContent />
//     </View>
//   )
// }

// export default NewAddress

import { View, Text } from 'react-native'
import React from 'react'
import UpdateAddressContent from '../../contents/updateAddress/UpdateAddress'

const index = () => {
  return (
    <View style={{flex:1,backgroundColor:'#F3F3F3'}}>
       <UpdateAddressContent />
    </View>
  )
}

export default index