import {
  Badge,
  Card,
  Container,
  Group,
  SimpleGrid,
  Text,
  Title,
  useMantineTheme,
} from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { creatFeature } from "../../components/feature";
import classes from './index.module.css';
import { WebsiteHeader } from '../../components/website/WebsiteHeader';
import { WebsiteFooter } from '../../components/website/WebsiteFooter';

export const Route = createFileRoute('/_pathlessLayout/')({
  component: HomeComponent,
})

function HomeComponent() {
  const theme = useMantineTheme();
  const features = creatFeature("size-10 color-blue").map((feature) => (
    <Card key={feature.title} shadow="md" radius="md" className={classes.card} padding="xl">
      {feature.icon}
      <Text fz="lg" fw={500} className={classes.cardTitle} mt="md">
        {feature.title}
      </Text>
      <Text fz="sm" c="dimmed" mt="sm">
        {feature.description}
      </Text>
    </Card >
  ));

  return <Container py="md">
    <WebsiteHeader />
    <Container size="lg" py="xl">
      <Group justify="center">
        <Badge color='green' variant="filled" size="lg">
          共享开源
        </Badge>
      </Group>

      <Title order={2} className={classes.title} ta="center" mt="sm">
        职位伯乐 - 协助招聘的工具
      </Title>


      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl" mt={50}>
        {features}
      </SimpleGrid>
    </Container>
    <WebsiteFooter />

  </Container>
}
