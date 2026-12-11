import { Text, View } from "react-native";


export default function PlaceholderScreen({ title }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}> 
    <Text style={{ fontSize: 18, fontWeight: '700' }}>{title}</Text>
    <Text style={{ color: 'gray' , marginTop: 10}}>준비중...</Text>

    </View>
  );
}
