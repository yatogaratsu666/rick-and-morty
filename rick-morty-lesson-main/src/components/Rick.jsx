import { useEffect, useState } from "react";
import { fetchEpisodes, fetchCharacters, fetchLocations } from "../api";
import { Collapse } from "./presentational/Collapse";
import "./Rick.css";

export const Rick = () => {
  const [episodes, setEpisodes] = useState([]);
  const [charactersByEpisodes, setCharactersByEpisodes] = useState({});
  const [isLoadingByEpisodes, setIsLoadingByEpisodes] = useState({});

  const [locations, setLocations] = useState([]);
  const [charactersByLocations, setCharactersByLocations] = useState({});
  const [isLoadingByLocations, setIsLoadingByLocations] = useState({});

  useEffect(() => {
    fetchEpisodes().then((data) => {
      setEpisodes(data);
    });

    fetchLocations().then((data) => {
      setLocations(data);
    });
  }, []);

  const handleEpisodeClick = (episode, e) => {
    e.stopPropagation(); 
    if (charactersByEpisodes[episode.id]) return; 

    const ids = episode.characters.map((character) => character.split("/").pop());

    setIsLoadingByEpisodes({ ...isLoadingByEpisodes, [episode.id]: true });

    fetchCharacters(ids).then((data) => {
      const charactersArray = Array.isArray(data) ? data : [data];
      setCharactersByEpisodes({ ...charactersByEpisodes, [episode.id]: charactersArray });
      setIsLoadingByEpisodes({ ...isLoadingByEpisodes, [episode.id]: false });
    });
  };

  const handleLocationClick = (location, e) => {
    e.stopPropagation(); 
    if (charactersByLocations[location.id]) return; 

    if (location.residents.length === 0) {
      setCharactersByLocations({ ...charactersByLocations, [location.id]: [] });
      return;
    }

    const ids = location.residents.map((resident) => resident.split("/").pop());

    setIsLoadingByLocations({ ...isLoadingByLocations, [location.id]: true });

    fetchCharacters(ids).then((data) => {
      const charactersArray = Array.isArray(data) ? data : [data];
      setCharactersByLocations({ ...charactersByLocations, [location.id]: charactersArray });
      setIsLoadingByLocations({ ...isLoadingByLocations, [location.id]: false });
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Alive":
        return "character-alive";
      case "Dead":
        return "character-dead";
      default:
        return "character-unknown";
    }
  };

  const episodesContent = (
    <div>
      {episodes.map((episode) => (
        <div
          key={episode.id}
          className="episode"
          onClick={(e) => handleEpisodeClick(episode, e)}
        >
          <h3>{episode.episode + ":" + episode.name}</h3>
          <div className="characters-container">
            {isLoadingByEpisodes[episode.id] && (
              <div className="loading">Загрузка...</div>
            )}
            {charactersByEpisodes[episode.id]?.map((character) => (
              <div
                key={episode.id + ":" + character.id}
                className={"character " + getStatusClass(character.status)}
              >
                <div className="character-left">
                  <img src={character.image} alt={character.name} />
                </div>
                <div className="character-right">
                  <h3>{character.name}</h3>
                  <div>Вид: {character.species}</div>
                  <div>Пол: {character.gender}</div>
                  <div>Локация: {character.location.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const locationsContent = (
    <div>
      {locations.map((location) => (
        <div
          key={location.id}
          className="episode" 
          onClick={(e) => handleLocationClick(location, e)}
        >
          <h3>{location.name}</h3>
          <div style={{ padding: "0 20px 10px", opacity: 0.8 }}>
            <div>Тип: {location.type}</div>
            <div>Измерение: {location.dimension}</div>
          </div>
          <div className="characters-container">
            {isLoadingByLocations[location.id] && (
              <div className="loading">Загрузка резидентов...</div>
            )}
            {charactersByLocations[location.id]?.length === 0 && (
              <div className="loading">В этой локации нет известных жителей.</div>
            )}
            {charactersByLocations[location.id]?.map((character) => (
              <div
                key={location.id + ":" + character.id}
                className={"character " + getStatusClass(character.status)}
              >
                <div className="character-left">
                  <img src={character.image} alt={character.name} />
                </div>
                <div className="character-right">
                  <h3>{character.name}</h3>
                  <div>Вид: {character.species}</div>
                  <div>Пол: {character.gender}</div>
                  <div>Локация: {character.location.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <Collapse title="Эпизоды" content={episodesContent} />
      <Collapse title="Локации" content={locationsContent} />
    </div>
  );
};
