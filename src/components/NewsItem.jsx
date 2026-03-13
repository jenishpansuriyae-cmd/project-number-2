import React from 'react'
const  NewsItem = (props) => {
  
    let {title, description, imageurl ,newsUrl, author, date,source} = props;
    return (
      <div className='overflow-none'>
        <div className="card">
          <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{left:'90%',zIndex:'1'}}>{source}</span>
          <img src={imageurl || "https://3dnews.ru/assets/external/illustrations/2026/03/03/1137705/taylor_01.jpg"}   className="card-img-top" alt="..."/>
            <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}...</p>
              <p className='card-text'><small className='text-muted'>By {author?"Unknown": author} on {new Date(date).toGMTString()}</small></p>
              <a href={newsUrl} target='_blank' className="btn btn-primary bg-dark">Read more</a>
            </div>
        </div>
      </div>
    )
  }

export default NewsItem
