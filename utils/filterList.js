  const filterData = (value, data, setter, attributes) => {
    // console.log(data)
    if (value) {
      let filteredData = [];
      for (let i = 0; i < attributes.length; i++) {
        // alert(data[i][attributes[i]])
        filteredData.push(
          ...data.filter(
            (item, _) => String(item[attributes[i]]).toLowerCase().includes(String(value).toLowerCase())
            
          )
        );
      }
      setter(() => Array.from(new Set(filteredData)));
    }
    else{
      setter(() => data);

    }
  };

  export default filterData