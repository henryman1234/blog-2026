import React from "react"
import PostListItem from "./PostListItem"
import  axios, { all } from "axios"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import apiRequest from "../utils/apiRequest"
import InfiniteScroll from 'react-infinite-scroll-component';
import Spinner from "./Spinner"


const PostList = function () {

    const fetchPosts = async function (pageParam: number) {
        const res = await apiRequest.get("/api/posts", {
            params: {page: pageParam, limit: 2}
        });
        return res.data
    }

    // const {isPending, error, data} = useQuery({
    //     queryKey: ["posts"],
    //     queryFn: () => fetchPosts(),
    // })
    const {
        data,
        error,
        fetchNextPage,
        hasNextPage,
        isFetching,
        refetch,
        isFetchingNextPage,
        status,
      } = useInfiniteQuery({
        queryKey: ['posts'],
        queryFn: ({pageParam = 1}) => fetchPosts(pageParam),
        initialPageParam: 1,
        getNextPageParam: (lastPage, pages) => lastPage.hasMore ? pages.length + 1 :undefined
    });

    console.log(data)

    if (status ===  "pending") {
        return <Spinner/>
    }

    if (status ===  "error") {
        return "Une érreur s'est produite";
    }

    const allPosts = data.pages?.flatMap((page) => page.posts)
    console.log(data)
    return (
        <InfiniteScroll
            dataLength={allPosts.length}
            next={fetchNextPage}
            hasMore={!!hasNextPage}
            loader={<p>Chargement..</p>}
            pullDownToRefresh
            pullDownToRefreshThreshold={50}
            refreshFunction={refetch}
           
        >
            
            {allPosts.map(function(post, index:number) {
                return(
                    <PostListItem key={post?._id} post={post}/>
                )
            })}

        </InfiniteScroll>


    )
}


export default PostList