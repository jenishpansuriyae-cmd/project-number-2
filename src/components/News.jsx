  import React,{ useEffect , useState}  from 'react'
  import NewsItem from './NewsItem'
  import Spinner from './spinner.jsx';
  import PropTypes, { string } from 'prop-types'
  import InfiniteScroll from 'react-infinite-scroll-component';
    const News = (props) =>{
      const [article, setArticle] = useState([]);
      const [loading, setLoading] = useState(true);
      const [page, setPage] = useState(1);
      const [totalResults, settotalResults] = useState(0);
      

      const capitalizeFirstLetter = (string) => {
        if(!string) return "";
        return string.charAt(0).toUpperCase() + string.slice(1);
      }
      const  updateNews = async() => {
      props.setProgress(0);
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
      setLoading(true);
      let data =  await fetch(url);
      props.setProgress(20);
      let parseData = await data.json();
      props.setProgress(70);
      setArticle(parseData.articles);
      settotalResults(parseData.totalResults);
      setLoading(false);
      props.setProgress(100);
    }

    useEffect(() =>{
       document.title = `${capitalizeFirstLetter(props.category)}- NewsMonkey`;
      updateNews();
    },[])
    
    const handleNextClick = async () => { 
    setPage(page + 1)
    updateNews();
  }
    const handleprevClick = async () => {
    setPage(page - 1)
    updateNews();
  }
    const fetchMoreData = async () =>{
      props.setProgress(0);
      setPage(page + 1);
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page+1}&pageSize=${props.pageSize}`;
      let data = await fetch(url);
      props.setProgress(60);
      let parseData = await data.json();
      console.log(parseData);
      setArticle(article.concat(parseData.articles))
      settotalResults(parseData.totalResults)
      props.setProgress(100);
    };


  
    const componentDidMount = () =>{
    // props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    props.setProgress(30); 
      // this.setState({loading:true});
      let data =   fetch(url);
      let parseData =  data.json();
      props.setProgress(100);
      console.log(parseData);
      }
      
      return (
        <>
          <h1 className="text-center  mb-5" style={{marginTop:'90px'}}>NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines</h1>
        {loading && <Spinner/>}
        <InfiniteScroll className='overflow-visible'
          dataLength={article.length}
          next={fetchMoreData}  
          hasMore={article.length !== totalResults}
          loader={<Spinner/>} >
        <div className='container'>
          <div className='row'>
            { article.map((element,index)=>{
            return (
            <div  className='col-lg-3 col-sm-12 gap-2 d-grid gap-3' key={element.url + index}>
                <NewsItem  title={element.title ? element.title.slice(0,45) : ""}
                  description={element.description ? element.description.slice(0,75) : ""}
                  imageurl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name.slice(0, 12)}
                />
            </div>
            )
            })}
          </div>
          </div>
          </InfiniteScroll>
          {/* <div className="container d-flex justify-content-between mt-4">
          <button disabled={page <= 1}  type="button" className="btn btn-dark pointer" onClick={handleprevClick}> &larr; Primary</button>
          <button disabled={page + 1 >  Math.ceil(totalResults/5)} type="button" className="btn btn-dark pointer" onClick={handleNextClick}>Next &rarr;</button>
          </div> */}
        </> 
      )


  defaultProps = {
      country:'in',
      pageSize:5,
      category:'general',
    }
  propTypes = {
    country:PropTypes.string,  
    pageSize:PropTypes.number, 
    }


  } 
  export default News