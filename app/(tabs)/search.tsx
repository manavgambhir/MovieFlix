import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from '@/constants/images'
import useFetch from '@/services/useFetch';
import { fetchMovies } from '@/services/api';
import MovieCard from '@/components/MovieCard';
import { icons } from '@/constants/icons';
import SearchBar from '@/components/SearchBar';
import { updateSearchCount } from '@/services/appwrite';

const search = () => {

  const [searchQuery,setSearchQuery] = useState('')

  const {
    data: moviesData = [],
    error: moviesError,
    loading: moviesLoading,
    refech: loadMovies,
    reset
  } = useFetch(() => fetchMovies({ query: searchQuery }),false);

  useEffect(()=>{
    const timeOutId = setTimeout(async ()=>{
      if(searchQuery.trim()){
        await loadMovies()        
      }
      else{
        reset()
      }
    }, 500)

    return () => clearTimeout(timeOutId)
  }, [searchQuery])

  useEffect(() => {
    if (moviesData && moviesData.length > 0) {
      console.log('Movies loaded:', moviesData);
      updateSearchCount(searchQuery.trim(), moviesData[0]);
    }
  }, [moviesData]);

  return (
    <View className='flex-1 bg-primary'>
      <Image
        source={images.bg}
        className='flex-1 absolute w-full z-0'
      />

      <FlatList
        data={moviesData}
        renderItem={({item})=>(
          <MovieCard
            {...item}
          />
        )}
        keyExtractor={(item)=>item.id.toString()}
        className='px-5'
        numColumns={3}
        columnWrapperStyle={{
          justifyContent:'center',
          gap: 16,
          marginVertical: 14
        }}
        contentContainerStyle={{
          paddingBottom: 100
        }}
        // Render at top
        ListHeaderComponent={
          <>
            <View className='w-full flex-row justify-center mt-20 items-center'>
              <Image
                source={icons.logo} className='w-12 h-10'
              />
            </View>

            <View className='my-5'>
              <SearchBar
                placeholder='Search movies...'
                value= {searchQuery}
                onChangeText={(text:string)=>{setSearchQuery(text)}}
              />
            </View>

            { moviesLoading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-3"
              />
            )}
             
            { moviesError && (
              <Text className='text-red-500 px-3 my-3'> Error: {moviesError?.message} </Text>
            )}

            { !moviesLoading && !moviesError && searchQuery.trim() && moviesData?.length > 0 && (
              <Text className='text-xl text-white font-bold'>Searfch result for {' '}
                <Text className='text-accent '>{searchQuery}</Text>
              </Text>
            )}
          </>
        }

        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className='mt-10 px-5'>
              <Text className='text-center text-gray-500'>
                {searchQuery.trim()? 'No Movies Found' : 'Search for a Movie'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  )
}

export default search