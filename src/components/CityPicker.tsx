import { useEffect, useState } from "react";
import AsyncSelect from "react-select/async";
import debounce from "lodash.debounce";
import { searchCities } from "../api/searchCities";
import { type SingleValue } from "react-select";
import { type ICity } from "../models/city";

type CityOption = {
  label: string;
  value: ICity;
};

const _loadSuggestions = (
  inputValue: string,
  callback: (options: CityOption[]) => void,
) => {
  if (inputValue.length < 3) {
    callback([]);
    return;
  }

  searchCities(inputValue)
    .then((resp) => {
      const options: CityOption[] = resp.map(
        ({ label, value }: CityOption) => ({
          label,
          value,
        }),
      );

      callback(options);
    })
    .catch(() => callback([]));
};

const loadSuggestions = debounce(_loadSuggestions, 1000);

interface ICityPickerProps {
  onSelectCity: (city: ICity) => void;
}

export default function CityPicker({ onSelectCity }: ICityPickerProps) {
  const [selectedOption, setSelectedOption] = useState<ICity | null>(null);

  const onChange = (option: SingleValue<CityOption>) => {
    setSelectedOption(option?.value as ICity);
  };

  useEffect(() => {
    if (!selectedOption) return;
    onSelectCity(selectedOption);
  }, [selectedOption, onSelectCity]);

  return (
    <AsyncSelect
      menuPortalTarget={document.body}
      menuPosition="fixed"
      loadOptions={loadSuggestions}
      placeholder="Почніть вводити назву міста"
      onChange={onChange}
      loadingMessage={() => "Завантаження..."}
      noOptionsMessage={({ inputValue }) =>
        inputValue.length < 3
          ? "Введіть мінімум 3 символи"
          : "Нічого не знайдено"
      }
    />
  );
}
