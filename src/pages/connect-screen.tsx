import { Card, Field, FieldLabel, Screen, Title } from '../ui/ui'

type ConnectScreenProps = {
    onConnect: () => void
}

export function ConnectScreen({ onConnect }: ConnectScreenProps) {
    return (
        <Screen>
            <Title>Parrot Zik 3</Title>
            <Card>
                <Field>
                    <FieldLabel hint="Наушники не подключены">
                        Подключение
                    </FieldLabel>
                </Field>
                <button
                    type="button"
                    className="tab"
                    style={{ width: '100%', marginTop: 8 }}
                    onClick={onConnect}
                >
                    Подключить
                </button>
            </Card>
        </Screen>
    )
}