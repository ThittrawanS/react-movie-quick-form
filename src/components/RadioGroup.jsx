import { RadioGroup as ChakraRadioGroup } from "@chakra-ui/react";

export default function RadioGroup({
  name,
  options,
  value,
  onChange,
  renderOption,
}) {
  return (
    <ChakraRadioGroup.Root
      name={name}
      colorPalette="pink"
      value={value}
      onValueChange={(details) => {
        onChange({
          target: { name, value: details.value ?? "" },
        });
      }}
      display="flex"
      flexDirection="column"
      gap="4"
      alignItems="flex-start"
    >
      {options.map((option) => (
        <ChakraRadioGroup.Item
          key={option.value}
          value={option.value}
          alignItems="flex-start"
          gap="3"
        >
          <ChakraRadioGroup.ItemHiddenInput />
          <ChakraRadioGroup.ItemIndicator mt="1" />
          <ChakraRadioGroup.ItemText>
            {renderOption(option)}
          </ChakraRadioGroup.ItemText>
        </ChakraRadioGroup.Item>
      ))}
    </ChakraRadioGroup.Root>
  );
}
