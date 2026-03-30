import { View, Map, Input } from '@tarojs/components'
import { useState } from 'react'
import { Button } from '@taroify/core'
import { showToast } from '@tarojs/taro' // 引入 Taro 的提示框
import Taro from '@tarojs/taro'
import './index.css'

const AMAP_API_KEY = '739981e1bacd6458703a02600839d486'; // 替换为你的高德地图 API Key

export default function Index () {
  const [latitude, setLatitude] = useState(32.35)   // 默认纬度（例：上海）
  const [longitude, setLongitude] = useState(115.56) // 默认经度
  const [address, setAddress] = useState(''); // 用于搜索的地址

  // 实现搜索功能，调用高德API获取经纬度
  const handleSearch = async () => {
    if (!address) {
      showToast({
        title: '请输入地址',
        icon: 'none',
        duration: 2000
      });
      return;
    }

    try {
      const response = await new Promise((resolve, reject) => {
        // 使用 Taro 的 request 方法
        Taro.request({
          url: `https://restapi.amap.com/v3/geocode/geo?key=${AMAP_API_KEY}&address=${encodeURIComponent(address)}`,
          method: 'GET',
          success: (res) => resolve(res),
          fail: (err) => reject(err)
        });
      });
      const data = response.data;

      if (data.status === '1' && data.geocodes.length > 0) {
        const location = data.geocodes[0].location.split(','); // 经纬度
        setLatitude(parseFloat(location[1])); // 纬度
        setLongitude(parseFloat(location[0])); // 经度
      } else {
        showToast({
          title: '地址未找到！',
          icon: 'none',
          duration: 2000
        });
      }
    } catch (error) {
      console.error('Error fetching the address:', error);
      showToast({
        title: '获取地址失败，请重试',
        icon: 'none',
        duration: 2000
      });
    }
  }

  return (
    <View style={{ padding: '20px', backgroundColor: '#f4f4f4', height: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '20px' }}>搜索地址定位</h1>

      {/* 地址输入框 */}
      <Input
        value={address}
        placeholder="输入地址"
        onInput={(e) => setAddress(e.detail.value)}
        style={{ marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc', padding: '10px', width: '100%' }}
      />
      <Button color="primary" onClick={handleSearch} style={{ width: '100%', borderRadius: '5px' }}>
        搜索
      </Button>

      {/* 地图组件 */}
      <Map
        style={{ width: '100%', height: '400px', marginTop: '20px', borderRadius: '5px', overflow: 'hidden' }}
        latitude={latitude}
        longitude={longitude}
        onError={() => {}}
        scale={14}
        markers={[{
          id: 1,
          latitude: latitude,
          longitude: longitude,
          title: '当前位置',
          iconPath: '',
          width: 0,
          height: 0,
        }]}
      />
    </View>
  )
}
