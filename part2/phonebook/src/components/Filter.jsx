const Filter = ({query, onChange}) => (
    <div>
        Filter shown with  <input value={query} onChange={onChange}/>
    </div>
)

export default Filter