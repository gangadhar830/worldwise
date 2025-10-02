/* eslint-disable react/prop-types */
import CityItem from './CityItem';
import styles from './CityList.module.css';
import SpinnerFullPage from './SpinnerFullPage';
import Message from './Message';
import { useCities } from '../Contexts/CitiesContext';

function CityList() {
  const { cities, isLoading } = useCities();
  if (isLoading) {
    return <SpinnerFullPage />;
  }
  if(cities.length === 0){
    return (
        <Message message="Add your first city by clicking on a city on the map"/>
    )
  }

  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}

export default CityList;
