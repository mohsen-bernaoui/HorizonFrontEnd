import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface RoleCheckboxProps {
  role: string;
  isChecked: boolean;
  setIsChecked: (checked: boolean) => void;
  actions: {
    add: boolean;
    edit: boolean;
    delete: boolean;
  };
  setActions: React.Dispatch<React.SetStateAction<{
    add: boolean;
    edit: boolean;
    delete: boolean;
  }>>;
}

 function RoleCheckbox({ role, isChecked, setIsChecked, actions, setActions }: RoleCheckboxProps) {
  return (
    <div className="flex flex-col space-y-2 w-full md:w-1/2 px-3 mb-6">
      <div className="flex items-center space-x-2">
        <Checkbox
          id={`${role}-manage`}
          checked={isChecked}
          onCheckedChange={setIsChecked}
        />
        <Label htmlFor={`${role}-manage`}>Manage {role}</Label>
      </div>
      {!isChecked && (
        <div className="ml-6 space-y-2">
          {['add', 'edit', 'delete'].map((action) => (
            <div key={action} className="flex items-center space-x-2">
              <Checkbox
                id={`${role}-${action}`}
                checked={actions[action as keyof typeof actions]}
                onCheckedChange={(checked) => 
                  setActions(prev => ({ ...prev, [action]: checked }))
                }
              />
              <Label htmlFor={`${role}-${action}`}>{action.charAt(0).toUpperCase() + action.slice(1)} {role}</Label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RoleCheckbox;