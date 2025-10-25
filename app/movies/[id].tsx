import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovieDetals } from "@/services/api";
import { icons } from "@/constants/icons";

interface movieInfoProps{
  label:string,
  value?: string|number|null
}

const MovieInfo = ({label,value}:movieInfoProps) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-100 font-bold text-sm mt-2">
      {value || "N/A"}
    </Text>
  </View>
)

const MovieDetails = () => {
  const { id }: { id: string } = useLocalSearchParams();

  const router = useRouter()

  const {
    data: movieDetailsData,
    loading: movieDetailsLoading,
    error: movieDetailsError,
  } = useFetch(() => fetchMovieDetals(id));

  return (
    <View className="flex-1 bg-primary">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movieDetailsData?.poster_path}`,
            }}
            className="w-full h-[450px]"
            resizeMode="stretch"
          />      
        </View>

        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white font-bold text-xl">{movieDetailsData?.title}</Text>
          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">
              {movieDetailsData?.release_date?.split("-")[0]} •
            </Text>
            <Text className="text-light-200 text-sm">{movieDetailsData?.runtime}m</Text>
          </View>

          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />

            <Text className="text-white font-bold text-sm">
              {Math.round(movieDetailsData?.vote_average ?? 0)}/10
            </Text>

            <Text className="text-light-200 text-sm">
              ({movieDetailsData?.vote_count} votes)
            </Text>
          </View>

          <MovieInfo label="Overview" value={movieDetailsData?.overview} />

          <MovieInfo
            label="Genres"
            value={movieDetailsData?.genres?.map((i) => i.name).join(" • ") || "N/A"}
          />

          <View className="flex-row justify-between w-1/2">
            <MovieInfo
              label="Budget"
              value={`$${(movieDetailsData?.budget ?? 0) / 1_000_000} million`}
            />
            <MovieInfo
              label="Revenue"
              value={`$${Math.round(
                (movieDetailsData?.revenue ?? 0) / 1_000_000
              )} million`}
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={
              movieDetailsData?.production_companies?.map((i) => i.name).join(" • ") ||
              "N/A"
            }
          />
        </View>

      </ScrollView>

      <TouchableOpacity
            className="absolute top-5 left-0 px-3.5 mx-5 bg-white opacity-80 rounded-full py-3.5 flex flex-row items-center justify-center z-50"
            onPress={router.back}
          >
            <Image
              source={icons.arrow}
              className="size-5 rotate-180"
              tintColor="#00000f"
            />
          </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;
