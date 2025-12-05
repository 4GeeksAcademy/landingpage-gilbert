export default function Card() {
  return (
    <div className="col-12 col-md-3 mb-4">
      <div className="card">
        <img 
          src="https://placehold.co/500x325" 
          className="card-img-top" 
          alt="Placeholder"
        />

        <div className="card-body text-center">
          <h5 className="card-title">Card Title</h5>
          <p className="card-text">
            Some quick example text to build on the card title.
          </p>
          <a href="#" className="btn btn-primary">Find out more!</a>
        </div>
      </div>
    </div>
  );
}
